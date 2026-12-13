// ===== 可替換的非同步資料層 =====
// CONFIG.BACKEND = "local" 用本機 localStorage；"supabase" 用 Supabase。兩者的函式輸入、輸出格式相同。
(function () {
  "use strict";
  const tables = new Set(['profiles', 'classes', 'class_members', 'groups', 'tasks',
    'todo_checks', 'messages', 'notifications', 'reward_log', 'owned_items']);

  // 複製 JSON 資料，避免呼叫端改動尚未儲存的物件。
  function copy(value) { return JSON.parse(JSON.stringify(value)); }
  // 確認資料表名稱有效。
  function checkTable(table) {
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

  // ===== 本機模式 =====
  // 建立以 localStorage 儲存、BroadcastChannel 同步的資料層。
  function createLocalStore() {
    const prefix = 'ga_db_', sessionKey = 'ga_db_current_user';
    const subscriptions = new Set(), seen = new Set();
    let channel = null;
    try { if (window.BroadcastChannel) channel = new BroadcastChannel('ga_db'); } catch (_) {}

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
      checkTable(table);
      if (!navigator.locks) throw new Error('瀏覽器不支援安全的跨分頁寫入，請用 localhost 的新版瀏覽器');
      return navigator.locks.request(prefix + table, action);
    }
    // 檢查識別碼與獎勵鍵的唯一性；同一個 user_id 的 reward_key 不能重複，更新時也不能破壞限制。
    function unique(table, rows, row, index = -1) {
      if (rows.some((other, i) => i !== index && other.id === row.id)) throw new Error('id 已存在');
      if (table === 'reward_log') {
        if (typeof row.reward_key !== 'string' || !row.reward_key.trim()) throw new Error('reward_key 不可空白');
        if (rows.some((other, i) => i !== index && other.user_id === row.user_id && other.reward_key === row.reward_key)) {
          throw new Error('reward_key 已存在');
        }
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
      const id = sessionStorage.getItem(sessionKey);
      const row = id ? read('profiles').find(profile => profile.id === id) : null;
      return row ? {id:row.id, email:row.email, display_name:row.display_name} : null;
    }
    // 以去除首尾空白的暱稱建立或取得本機帳號。
    async function signIn(displayName) {
      if (window.CONFIG.ALLOW_GUEST === false) throw new Error('訪客登入已關閉，請使用 Google 登入');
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
    // 本機模式沒有 OAuth 後端。
    async function signInWithGoogle() { throw new Error('本機模式不支援 Google 登入'); }
    // 只登出此分頁，不刪除帳號與其他資料。
    async function signOut() { sessionStorage.removeItem(sessionKey); }
    // 查詢全部符合條件的資料。
    async function list(table, filter = {}) { checkTable(table); return copy(read(table).filter(row => matches(row, object(filter)))); }
    // 以識別碼取得單筆資料。
    async function get(table, id) { checkTable(table); return copy(read(table).find(row => row.id === id) || null); }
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
      checkTable(table);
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
    // 本機遊戲交易以同一把跨分頁鎖序列化；伺服器模式由 PostgreSQL 交易處理。
    async function gameTransaction(action) {
      return locked('reward_log', async () => {
        const user = await currentUser();
        if (!user) throw new Error('請先登入');
        return action(user.id);
      });
    }
    // 本機獎勵也使用穩定鍵，並限制 UTC 每日三次小遊戲獎勵。
    async function claimReward(type, key) {
      return gameTransaction(userId => {
        const rows = read('reward_log'), rewardKey = type+':'+key;
        if (rows.some(row => row.user_id===userId && row.reward_key===rewardKey)) return 0;
        const today = new Date().toISOString().slice(0,10);
        if (type==='minigameWin' && rows.filter(row => row.user_id===userId && row.reward_key.startsWith('minigameWin:') && row.created_at.startsWith(today)).length>=3) return 0;
        const amount = window.REWARDS[type];
        if (!amount) throw new Error('無效的獎勵');
        add('reward_log',rows,{user_id:userId,reward_key:rewardKey,amount});
        return amount;
      });
    }
    // 同一鎖內檢查餘額與所有權，寫入失敗時還原兩張本機資料表。
    async function purchaseItem(itemId) {
      return gameTransaction(userId => {
        const item = [...window.ITEMS,...window.MASCOT.accessories].find(item => item.id===itemId);
        if (!item) throw new Error('找不到商品');
        const rewards = read('reward_log'), owned = read('owned_items');
        const balance = rewards.filter(row => row.user_id===userId).reduce((sum,row)=>sum+row.amount,0);
        if (!item.price || owned.some(row=>row.user_id===userId&&row.item_id===itemId) || balance<item.price) return false;
        const before = ['reward_log','owned_items'].map(table => localStorage.getItem(prefix+table));
        try {
          add('reward_log',rewards,{user_id:userId,reward_key:'purchase:'+itemId,amount:-item.price});
          add('owned_items',owned,{user_id:userId,item_id:itemId});
        } catch(error) {
          ['reward_log','owned_items'].forEach((table,index)=>before[index]===null?localStorage.removeItem(prefix+table):localStorage.setItem(prefix+table,before[index]));
          throw error;
        }
        return true;
      });
    }
    // 本機保存前一樣確認帳號、部位、顏色及已購買物品。
    async function saveAvatar(memberId, avatar) {
      return gameTransaction(async userId => {
        const member = await get('class_members',memberId);
        if (!member || member.user_id!==userId) throw new Error('找不到自己的班級資料');
        const owned = read('owned_items').filter(row=>row.user_id===userId).map(row=>row.item_id);
        const saved = {};
        for (const slot of window.AVATAR_SLOTS) {
          const item = window.ITEMS.find(item=>item.id===avatar[slot.id]&&item.slot===slot.id);
          if (!item || (item.price>0&&!owned.includes(item.id))) throw new Error('尚未擁有這個部件');
          saved[slot.id]=item.id;
        }
        if (!window.HAIR_COLORS[avatar.hairColor] || !window.OUTFIT_COLORS[avatar.outfitColor]) throw new Error('無效的穿搭顏色');
        Object.assign(saved,{hairColor:avatar.hairColor,outfitColor:avatar.outfitColor,role:member.primary_role,saved:true});
        await update('class_members',memberId,{avatar:saved});
        return saved;
      });
    }
    return {signIn, signInWithGoogle, signOut, currentUser, list, get, insert, update, remove, updateIf, subscribe, claimReward, purchaseItem, saveAvatar};
  }

  // ===== Supabase 模式 =====
  // 建立以 Supabase 資料表與即時同步為後端的資料層。
  function createSupabaseStore() {
    if (!window.supabase?.createClient) throw new Error('尚未載入 Supabase 套件');
    // 在套件清理 OAuth 回傳網址前保留失敗原因，不保存 token。
    const callbackUrl = new URL(window.location.href);
    const callbackParams = new URLSearchParams(callbackUrl.hash.slice(1));
    let callbackError = callbackUrl.searchParams.get('error_description') || callbackParams.get('error_description') ||
      callbackUrl.searchParams.get('error') || callbackParams.get('error');
    // 用 sessionStorage 保存登入，同一台電腦的不同分頁可以是不同的人。
    const client = window.supabase.createClient(window.CONFIG.SUPABASE_URL, window.CONFIG.SUPABASE_ANON_KEY,
      {auth:{storage:window.sessionStorage, persistSession:true, flowType:"pkce", detectSessionInUrl:true}});

    // 把 Supabase 的錯誤轉成 Error，訊息包含 Supabase 回傳的 message。
    function fail(error, action) {
      const err = new Error(action + '失敗：' + (error?.message || '未知錯誤'));
      err.code = error?.code;
      throw err;
    }
    // 依每個欄位加上相等條件；null 要用 is 比對。
    function where(query, filter) {
      for (const [key, value] of Object.entries(filter)) {
        if (value === null) query = query.is(key, null);
        else if (typeof value === 'object') query = query.eq(key, JSON.stringify(value));
        else query = query.eq(key, value);
      }
      return query;
    }
    // Google 身分由 Auth 提供，訪客不套用 Google 網域限制。
    function isGoogle(user) {
      return user.app_metadata?.provider === 'google' || user.identities?.some(identity => identity.provider === 'google');
    }
    // 等套件自動處理 OAuth 回傳，再確認帳號與個人資料。
    async function currentUser() {
      const {data:auth, error:authError} = await client.auth.getSession();
      if (callbackError) {
        const message = callbackError; callbackError = null;
        const url = new URL(window.location.href);
        for (const key of ['error','error_code','error_description']) url.searchParams.delete(key);
        if (new URLSearchParams(url.hash.slice(1)).has('error')) url.hash = '';
        window.history.replaceState(null, '', url.href);
        throw new Error('Google 登入失敗：' + message);
      }
      if (authError) fail(authError, '讀取登入狀態');
      let user = auth.session?.user;
      if (!user) return null;
      if (isGoogle(user)) {
        const {data, error} = await client.auth.getUser();
        if (error) fail(error, '確認 Google 帳號');
        user = data.user;
        if (!user) throw new Error('找不到 Google 登入帳號，請重新登入');
        const email = user.email || '';
        const domain = (window.CONFIG.ALLOWED_DOMAIN || '').trim().toLowerCase();
        if (domain && email.slice(email.lastIndexOf('@') + 1).toLowerCase() !== domain) {
          await signOut();
          throw new Error('請使用 @' + window.CONFIG.ALLOWED_DOMAIN + ' 的信箱登入');
        }
        const metadata = user.user_metadata || {};
        const name = metadata.full_name || metadata.name || email.split('@')[0];
        const {data:profile, error:profileError} = await client.from('profiles')
          .upsert({id:user.id, email, display_name:name}, {onConflict:'id'}).select().single();
        if (profileError) fail(profileError, '儲存 Google 個人資料');
        return {id:profile.id, email:profile.email, display_name:profile.display_name};
      }
      if (window.CONFIG.ALLOW_GUEST === false) {
        await signOut();
        throw new Error('訪客登入已關閉，請使用 Google 登入');
      }
      const {data, error} = await client.from('profiles').select('*').eq('id', user.id).maybeSingle();
      if (error) fail(error, '讀取使用者');
      return data ? {id:data.id, email:data.email, display_name:data.display_name} : null;
    }
    // 回到目前頁面的路徑，不把查詢參數或分頁送入 OAuth。
    async function signInWithGoogle() {
      const redirect = new URL(window.location.href);
      redirect.search = ''; redirect.hash = '';
      const {data, error} = await client.auth.signInWithOAuth({provider:'google', options:{redirectTo:redirect.href}});
      if (error) fail(error, 'Google 登入');
      return data;
    }
    // 沒登入時以匿名帳號登入，再寫入暱稱。
    async function signIn(displayName) {
      if (window.CONFIG.ALLOW_GUEST === false) throw new Error('訪客登入已關閉，請使用 Google 登入');
      if (typeof displayName !== 'string' || !displayName.trim()) throw new Error('暱稱不可空白');
      const name = displayName.trim();
      const {data:auth, error:authError} = await client.auth.getSession();
      if (authError) fail(authError, '讀取登入狀態');
      if (auth.session?.user && isGoogle(auth.session.user)) return currentUser();
      let id = auth.session?.user?.id;
      if (!id) {
        const {data, error} = await client.auth.signInAnonymously();
        if (error) fail(error, '登入');
        id = data.user.id;
      }
      const {data, error} = await client.from('profiles')
        .upsert({id, display_name:name, email:null}).select().single();
      if (error) fail(error, '儲存暱稱');
      return {id:data.id, email:data.email, display_name:data.display_name};
    }
    // 登出此分頁的帳號。
    async function signOut() {
      const {error} = await client.auth.signOut({scope:'local'});
      if (error) fail(error, '登出');
    }
    // 查詢全部符合條件的資料，依建立時間由舊到新。
    async function list(table, filter = {}) {
      checkTable(table);
      const {data, error} = await where(client.from(table).select('*'), object(filter))
        .order('created_at', {ascending:true});
      if (error) fail(error, '讀取 ' + table);
      return data;
    }
    // 以識別碼取得單筆資料，找不到回傳空值。
    async function get(table, id) {
      checkTable(table);
      const {data, error} = await client.from(table).select('*').eq('id', id).maybeSingle();
      if (error) fail(error, '讀取 ' + table);
      return data;
    }
    // 新增資料並回傳新增後的資料。
    // 先新增再用 id 讀回：加入班級、寫通知給別人時，新增當下的權限規則讀不到新資料，
    // 直接 insert().select() 會被拒絕，所以分兩步；讀不到時回傳送出的資料加上建立時間。
    async function insert(table, row) {
      checkTable(table);
      const input = object(row);
      input.id ??= crypto.randomUUID();
      const {error} = await client.from(table).insert(input);
      if (error) fail(error, '新增 ' + table);
      return await get(table, input.id) || {...input, created_at:input.created_at ?? new Date().toISOString()};
    }
    // 更新指定資料，找不到時回傳空值。
    async function update(table, id, changes) {
      checkTable(table);
      const {data, error} = await client.from(table).update(object(changes)).eq('id', id).select().maybeSingle();
      if (error) fail(error, '更新 ' + table);
      return data;
    }
    // 全部預期欄位符合才更新，回傳是否成功。
    async function updateIf(table, id, expected, changes) {
      checkTable(table);
      const query = client.from(table).update(object(changes)).eq('id', id);
      const {data, error} = await where(query, object(expected)).select();
      if (error) fail(error, '更新 ' + table);
      return data.length === 1;
    }
    // 移除指定資料並回傳移除前的資料，找不到時回傳空值。
    async function remove(table, id) {
      checkTable(table);
      const {data, error} = await client.from(table).delete().eq('id', id).select();
      if (error) fail(error, '刪除 ' + table);
      return data[0] || null;
    }
    // 訂閱此表的變更；第一個條件交給 Supabase 篩選，其餘收到後自己比對。
    async function subscribe(table, filter = {}, callback) {
      checkTable(table);
      if (typeof callback !== 'function') throw new Error('訂閱需要 callback');
      const conditions = object(filter);
      const first = Object.entries(conditions).find(([, value]) => value !== null && typeof value !== 'object');
      const options = {event:'*', schema:'public', table};
      if (first) options.filter = first[0] + '=eq.' + first[1];
      const types = {INSERT:'insert', UPDATE:'update', DELETE:'delete'};
      // 剛登入時套件還沒把新帳號交給即時連線，先手動交給它，否則權限規則會擋掉事件。
      const {data:auth, error:authError} = await client.auth.getSession();
      if (authError) fail(authError, '讀取登入狀態');
      if (auth.session) await client.realtime.setAuth(auth.session.access_token);
      const channel = client.channel('ga-' + table + '-' + crypto.randomUUID());
      channel.on('postgres_changes', options, payload => {
        const type = types[payload.eventType];
        const row = type === 'delete' ? payload.old : payload.new;
        if (!type || !row) return;
        // 刪除事件只帶 id，缺少的欄位無法比對時照樣通知。
        const ok = Object.entries(conditions).every(([key, value]) =>
          (type === 'delete' && !(key in row)) || equal(row[key], value));
        if (!ok) return;
        try { Promise.resolve(callback({type, row})).catch(() => {}); } catch (_) {}
      });
      // 只處理第一次結果；頻道關閉時不再移除頻道，否則移除又觸發關閉會無限遞迴（登出後重進卡住）。
      let settled = false, removed = false;
      const remove = () => { if (!removed) { removed = true; void client.removeChannel(channel); } };
      await new Promise((resolve, reject) => {
        // 連線卡住時最多等 12 秒就回報錯誤，避免入口一直停在「正在建立」。
        const timer = setTimeout(() => {
          if (settled) return;
          settled = true; remove();
          reject(new Error('即時同步連線逾時，請再試一次'));
        }, 12000);
        channel.subscribe((status, error) => {
          if (settled) return;
          if (status === 'SUBSCRIBED') { settled = true; clearTimeout(timer); resolve(); }
          else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') {
            settled = true; clearTimeout(timer);
            if (status === 'CLOSED') removed = true; else remove();
            reject(new Error('即時同步連線失敗：' + (error?.message || status)));
          }
        });
      });
      // 取消訂閱後移除頻道，重複呼叫也只移除一次。
      return function unsubscribe() { remove(); };
    }
    // 遊戲交易只呼叫伺服器 RPC，不在前端拆成多個寫入。
    async function gameRpc(name, args) {
      const {data, error} = await client.rpc(name,args);
      if (error) fail(error, '儲存遊戲資料（請確認已套用 game-sync.sql）');
      return data;
    }
    return {signIn, signInWithGoogle, signOut, currentUser, list, get, insert, update, remove, updateIf, subscribe,
      claimReward:(type,key)=>gameRpc('ga_claim_reward',{p_type:type,p_key:key}),
      purchaseItem:item=>gameRpc('ga_purchase_item',{p_item:item}),
      saveAvatar:(member,avatar)=>gameRpc('ga_save_avatar',{p_member:member,p_avatar:avatar})};
  }

  // ===== 依設定選擇後端 =====
  // 後端設定錯誤時，每個函式都以 Promise rejection 回報。
  function createBrokenStore(error) {
    const reject = async () => { throw error; };
    return {signIn:reject, signInWithGoogle:reject, signOut:reject, currentUser:reject, list:reject, get:reject,
      insert:reject, update:reject, remove:reject, updateIf:reject, subscribe:reject,
      claimReward:reject, purchaseItem:reject, saveAvatar:reject};
  }
  let store;
  try {
    const backend = window.CONFIG?.BACKEND;
    if (backend === 'local') store = createLocalStore();
    else if (backend === 'supabase') store = createSupabaseStore();
    else throw new Error('尚未設定此後端的資料層');
  } catch (error) { store = createBrokenStore(error); }
  window.Store = store;
})();
