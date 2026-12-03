// ===== 可替換的非同步資料層 =====
(function () {
  "use strict";
  const tables = new Set(['profiles', 'classes', 'class_members', 'groups', 'tasks',
    'todo_checks', 'messages', 'notifications', 'reward_log', 'owned_items']);
  const prefix = 'ga_db_', sessionKey = 'ga_db_current_user';
  const subscriptions = new Set(), seen = new Set();
  let channel = null;
  try { if (window.BroadcastChannel) channel = new BroadcastChannel('ga_db'); } catch (_) {}

  // 複製 JSON 資料，避免呼叫端改動尚未儲存的物件。
  function copy(value) { return JSON.parse(JSON.stringify(value)); }
  // 確認目前實作與資料表名稱有效。
  function check(table) {
    if (window.CONFIG?.BACKEND !== 'local') throw new Error('尚未設定此後端的資料層');
    if (table !== undefined && !tables.has(table)) throw new Error('未知的資料表：' + table);
  }
  // 比較 JSON 欄位值，物件不受鍵順序影響。
  function equal(a, b) {
    if (a === b) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every(key =>
      Object.prototype.hasOwnProperty.call(b, key) && equal(a[key], b[key]));
  }
  // 所有指定欄位相等時才符合查詢條件。
  function matches(row, filter) {
    return Object.entries(filter).every(([key, value]) => equal(row[key], value));
  }
  // 驗證並複製輸入的資料物件。
  function object(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('資料必須是物件');
    return copy(value);
  }
  // 讀取資料表；變更資訊放在容器中，不加入資料列欄位。
  function read(table) {
    const data = JSON.parse(localStorage.getItem(prefix + table) || '{"rows":[]}');
    const rows = Array.isArray(data) ? data : data.rows;
    if (!Array.isArray(rows)) throw new Error('資料表格式錯誤：' + table);
    return rows;
  }
  // 隔離訂閱者錯誤，避免已完成的寫入被誤判為失敗。
  async function deliver(subscription, event) {
    try { await subscription.callback(copy(event)); } catch (_) {}
  }
  // 將同一筆跨通道變更去重，修改前後任一符合條件都通知。
  function receive(change) {
    if (!change || !tables.has(change.table) || !change.id || seen.has(change.id)) return;
    seen.add(change.id);
    if (seen.size > 2048) seen.delete(seen.values().next().value);
    for (const subscription of subscriptions) {
      if (subscription.table === change.table &&
          (matches(change.row, subscription.filter) ||
           (change.oldRow && matches(change.oldRow, subscription.filter)))) {
        void deliver(subscription, {type:change.type, row:change.row});
      }
    }
  }
  // 儲存資料與同次變更，讓 storage 備案能提供完整事件。
  function write(table, rows, type, row, oldRow = null) {
    const change = {id:crypto.randomUUID(), table, type, row, oldRow};
    localStorage.setItem(prefix + table, JSON.stringify({rows, change}));
    receive(change);
    try { channel?.postMessage(change); } catch (_) {}
  }
  // 使用同源跨分頁鎖，將讀取、條件判斷和寫回視為一次操作。
  async function locked(table, action) {
    check(table);
    if (!navigator.locks) throw new Error('瀏覽器不支援安全的跨分頁寫入，請用 localhost 的新版瀏覽器');
    return navigator.locks.request(prefix + table, action);
  }
  // 檢查識別碼與獎勵鍵的唯一性，更新時也不能破壞限制。
  function unique(table, rows, row, index = -1) {
    if (rows.some((other, i) => i !== index && other.id === row.id)) throw new Error('id 已存在');
    if (table === 'reward_log') {
      if (typeof row.reward_key !== 'string' || !row.reward_key.trim()) throw new Error('reward_key 不可空白');
      if (rows.some((other, i) => i !== index && other.reward_key === row.reward_key)) throw new Error('reward_key 已存在');
    }
  }
  // 插入單筆資料並補上識別碼和建立時間。
  function add(table, rows, input) {
    const row = {...input, id:input.id ?? crypto.randomUUID(), created_at:input.created_at ?? new Date().toISOString()};
    unique(table, rows, row);
    rows.push(row);
    write(table, rows, 'insert', row);
    return copy(row);
  }
  // 取得目前分頁的使用者，登出或帳號已移除時回傳空值。
  async function currentUser() {
    check();
    const id = sessionStorage.getItem(sessionKey);
    const row = id ? read('profiles').find(profile => profile.id === id) : null;
    return row ? {id:row.id, email:row.email, display_name:row.display_name} : null;
  }
  // 以去除首尾空白的暱稱建立或取得本機帳號。
  async function signIn(displayName) {
    if (typeof displayName !== 'string' || !displayName.trim()) throw new Error('暱稱不可空白');
    const name = displayName.trim();
    await locked('profiles', () => {
      const rows = read('profiles');
      const row = rows.find(profile => profile.display_name === name) ||
        add('profiles', rows, {display_name:name, email:null});
      sessionStorage.setItem(sessionKey, row.id);
    });
    return currentUser();
  }
  // 只登出此分頁，不刪除帳號與其他資料。
  async function signOut() { check(); sessionStorage.removeItem(sessionKey); }
  // 查詢全部符合條件的資料。
  async function list(table, filter = {}) { check(table); return copy(read(table).filter(row => matches(row, object(filter)))); }
  // 以識別碼取得單筆資料。
  async function get(table, id) { check(table); return copy(read(table).find(row => row.id === id) || null); }
  // 在跨分頁鎖中新增資料。
  async function insert(table, row) { const input = object(row); return locked(table, () => add(table, read(table), input)); }
  // 共用更新流程，保持識別碼及建立時間不變。
  async function changeRow(table, id, expected, changes) {
    const patch = object(changes);
    return locked(table, () => {
      const rows = read(table), index = rows.findIndex(row => row.id === id);
      if (index < 0 || (expected && !matches(rows[index], expected))) return expected ? false : null;
      const oldRow = rows[index];
      if (('id' in patch && patch.id !== oldRow.id) ||
          ('created_at' in patch && patch.created_at !== oldRow.created_at)) throw new Error('不可修改 id 或 created_at');
      const row = {...oldRow, ...patch};
      unique(table, rows, row, index);
      rows[index] = row;
      write(table, rows, 'update', row, oldRow);
      return expected ? true : copy(row);
    });
  }
  // 更新指定資料，找不到時回傳空值。
  async function update(table, id, changes) { return changeRow(table, id, null, changes); }
  // 全部預期欄位符合才更新，回傳是否成功。
  async function updateIf(table, id, expected, changes) { return changeRow(table, id, object(expected), changes); }
  // 移除指定資料並回傳移除前的資料。
  async function remove(table, id) {
    return locked(table, () => {
      const rows = read(table), index = rows.findIndex(row => row.id === id);
      if (index < 0) return null;
      const [row] = rows.splice(index, 1);
      write(table, rows, 'delete', row);
      return copy(row);
    });
  }
  // 訂閱此表的變更；使用 await 取得取消訂閱函式。
  async function subscribe(table, filter = {}, callback) {
    check(table);
    if (typeof callback !== 'function') throw new Error('訂閱需要 callback');
    const subscription = {table, filter:object(filter), callback};
    subscriptions.add(subscription);
    // 取消訂閱後不再派送新事件。
    return function unsubscribe() { subscriptions.delete(subscription); };
  }
  // 接收 BroadcastChannel 的即時通知。
  if (channel) channel.onmessage = event => receive(event.data);
  // 接收 storage 備案，包括重設 demo 時移除資料表的事件。
  window.addEventListener('storage', function (event) {
    if (event.storageArea !== localStorage) return;
    const names = event.key === null ? [...tables] : [event.key.slice(prefix.length)];
    if (event.key !== null && !event.key.startsWith(prefix)) return;
    for (const table of names) {
      if (!tables.has(table)) continue;
      try {
        const data = JSON.parse(event.newValue || 'null');
        if (data?.change) receive(data.change);
        else if (event.oldValue) {
          const old = JSON.parse(event.oldValue);
          for (const row of (Array.isArray(old) ? old : old.rows)) {
            receive({id:crypto.randomUUID(), table, type:'delete', row});
          }
        }
      } catch (_) {}
    }
  });
  window.Store = {signIn, signOut, currentUser, list, get, insert, update, remove, updateIf, subscribe};
})();
