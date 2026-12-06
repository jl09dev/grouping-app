(function () {
  const replies = {
    PL:['我想到一個新點子，等一下畫給大家看。','如果從使用者的角度開始呢？','我們可以先各提一個做法，再挑一個試試。'],
    ME:['先把兩個方案的優缺點列在一起吧。','我可以幫忙檢查這個做法的風險。','要不要先訂一個大家都同意的判斷標準？'],
    SP:['技術的部分可以先問我。','我先做個小測試，再把結果貼上來。','這部分我熟，我整理一個例子給大家。'],
    CO:['我們先確認誰需要什麼支援。','我可以把這次的討論整理成分工。','要不要約個短會，讓每個人都說一下想法？'],
    RI:['我去找看看有沒有可以參考的資料。','我認識可能懂這題的人，可以去問問。','需要訪談時，我可以幫忙聯絡。'],
    TW:['嗨，大家一起加油！','有人卡住的話，我可以一起想。','我們先聽完每個人的想法吧。'],
    SH:['我們先定一個今天做得到的目標吧。','我來提醒大家下一個期限。','有想法就先試，試完再調整。'],
    IMP:['我把這個想法拆成幾個小步驟。','先做最容易驗證的那一項吧。','我可以幫忙把討論整理成待辦。'],
    CF:['成果出來後，我可以幫忙檢查細節。','交出去前，我們一起走一遍流程。','我先整理一份最後的檢查清單。']
  };


  // 顯示 Store 聊天室，立即回傳清理函式以處理載入途中離開的情況。
  function mountChat(el, members, options) {
    const {groupId, user, onMessage, onError} = options;
    const game = window.Game;
    const byId = new Map(members.map(member => [member.id,member]));
    const teammates = members.filter(member => member.id !== user.id);
    const allowReplies = teammates.length > 0 && teammates.every(member => member.id.startsWith('fake-'));
    const messages = new Map(), speech = new Map(), timers = new Set();
    let frame, cancelSubscription, active = true, ready = false, sending = false;
    let jumpUntil = 0, replyCount = 0, lastSpeaking = '';
    el.innerHTML = [
      '<div id="icebreaker-slot"></div>',
      '<article class="card chat-square"><h2>聊天廣場</h2><canvas width="320" height="112" role="img" aria-label="組員的像素小人與對話泡泡"></canvas></article>',
      '<div class="card"><div class="chat-log" role="log" aria-label="組內訊息" tabindex="0"></div>',
      '<p class="chat-status" role="status">正在讀取訊息…</p>',
      '<form class="chat-compose"><input name="message" type="text" aria-label="輸入訊息" placeholder="輸入訊息" maxlength="160" autocomplete="off"><button class="btn-primary" type="submit">送出</button></form>',
      '<div class="chat-reactions"><button class="btn-secondary" type="button" data-reaction="👍" aria-label="讚">👍</button><button class="btn-secondary" type="button" data-reaction="😂" aria-label="笑">😂</button><button class="btn-secondary" type="button" data-reaction="🔥" aria-label="火熱">🔥</button><button class="btn-secondary" type="button" data-reaction="🙏" aria-label="感謝">🙏</button></div></div>'
    ].join('');
    const slot = el.querySelector('#icebreaker-slot');
    let closeIcebreaker;
    if (typeof window.mountIcebreaker === 'function') closeIcebreaker = window.mountIcebreaker(slot,members);
    else slot.innerHTML = '<div class="card">破冰小遊戲即將開放</div>';
    const canvas = el.querySelector('.chat-square canvas'), ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const log = el.querySelector('.chat-log'), form = el.querySelector('form');
    const input = form.elements.namedItem('message'), status = el.querySelector('.chat-status');

    // 顯示操作錯誤，不留下未處理的非同步例外。
    function report(error) {
      if (!active) return;
      status.textContent = error.message || '目前無法讀取聊天室';
      if (onError) onError(error);
    }
    // 以建立時間排序，相同時間時以識別碼固定順序。
    function orderedMessages() {
      return [...messages.values()].sort((a,b) => a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id));
    }
    // 畫出安全的文字、暱稱、時間與小人頭像。
    function renderLog() {
      if (!active) return;
      const entries = document.createDocumentFragment();
      for (const entry of orderedMessages()) {
        const member = byId.get(entry.user_id);
        const row = document.createElement('div');
        row.className = 'chat-entry' + (entry.user_id === user.id ? ' chat-mine' : '');
        row.dataset.messageId = entry.id;
        if (member) {
          const portrait = document.createElement('canvas');
          portrait.width = portrait.height = 16;
          portrait.setAttribute('aria-hidden','true');
          window.drawAvatar(portrait.getContext('2d'),window.memberAvatar(member.avatarId || member.id),8,16);
          row.append(portrait);
        }
        const bubble = document.createElement('div');
        const name = document.createElement('strong'), text = document.createElement('p'), time = document.createElement('time');
        name.textContent = member?.name || '組員';
        text.textContent = entry.text;
        const date = new Date(entry.created_at);
        time.dateTime = entry.created_at;
        time.textContent = date.toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit',hour12:false});
        time.title = date.toLocaleString('zh-TW');
        bubble.append(name,text,time);
        row.append(bubble);
        entries.append(row);
      }
      log.replaceChildren(entries);
      log.scrollTop = log.scrollHeight;
    }
    // 以識別碼合併即時訊息，只讓新收到的訊息冒泡三秒。
    function receive(event, announce = true) {
      if (!active || event.row.group_id !== groupId) return;
      const row = event.row, fresh = !messages.has(row.id);
      if (event.type === 'delete') messages.delete(row.id);
      else messages.set(row.id,row);
      if (announce && fresh && event.type === 'insert') speech.set(row.user_id,{text:row.text,until:Date.now()+3000});
      renderLog();
    }
    // 先讀歷史再訂閱，訂閱後補查一次以涵蓋初始化空窗。
    async function initialize() {
      const history = await Store.list('messages',{group_id:groupId});
      if (!active) return;
      history.forEach(row => messages.set(row.id,row));
      renderLog();
      const cancel = await Store.subscribe('messages',{group_id:groupId},receive);
      if (!active) { cancel(); return; }
      cancelSubscription = cancel;
      const latest = await Store.list('messages',{group_id:groupId});
      if (!active) return;
      latest.forEach(row => receive({type:'insert',row}));
      ready = true;
      status.textContent = '';
    }
    // 每位組員都有站位，其他分頁傳來的訊息也會冒泡。
    function draw() {
      if (!active) return;
      const now = Date.now(), count = members.length;
      for (const [id,bubble] of speech) if (bubble.until <= now) speech.delete(id);
      const speaking = [...speech].map(([id,bubble]) => id+':'+bubble.text).sort().join(',');
      if (speaking !== lastSpeaking) {
        canvas.setAttribute('aria-label','組員的像素小人與對話泡泡'+[...speech].map(([id,bubble]) => '；'+(byId.get(id)?.name || '組員')+'說：'+bubble.text).join(''));
        lastSpeaking = speaking;
      }
      ctx.fillStyle = '#8CC56B'; ctx.fillRect(0,0,320,112);
      ctx.fillStyle = '#5E9E4B';
      for (let x=4;x<320;x+=16) ctx.fillRect(x,16+(x*7)%13,4,2);
      ctx.fillStyle = '#CDB67E'; ctx.fillRect(0,68,320,30);
      ctx.fillStyle = '#E8D7A8'; ctx.fillRect(0,70,320,26);
      ctx.font = '12px "Cubic 11",sans-serif'; ctx.textAlign = 'center';
      members.forEach((member,index) => {
        const x = Math.round((index+0.5)*320/count);
        const jump = member.id === user.id && now<jumpUntil ? Math.round(Math.sin((jumpUntil-now)/440*Math.PI)*11) : 0;
        const feet = 86-jump;
        window.drawAvatar(ctx,window.memberAvatar(member.avatarId || member.id),x,feet,2,0,'down');
        ctx.fillStyle = '#3B2615'; ctx.fillText(member.name,x,108);
        if (!speech.has(member.id)) return;
        const chars = Array.from(speech.get(member.id).text);
        const shown = chars.length>3 ? chars.slice(0,2).join('')+'…' : chars.join('');
        const width = Math.min(40,Math.ceil(ctx.measureText(shown).width)+6), y = feet-50;
        ctx.fillRect(x-Math.floor(width/2),y,width,14); ctx.fillRect(x-2,y+14,4,3);
        ctx.fillStyle = '#F6E7C1'; ctx.fillRect(x-Math.floor(width/2)+1,y+1,width-2,12);
        ctx.fillStyle = '#3B2615'; ctx.fillText(shown,x,y+11);
      });
      frame = requestAnimationFrame(draw);
    }
    // 只有全為假同學的組別，才排程原本依角色產生的回覆。
    function scheduleReply() {
      if (!active || !allowReplies) return;
      const seed = Date.now()+replyCount++, member = teammates[seed%teammates.length];
      const lines = replies[member.roles[0]];
      if (!lines) return;
      const timer = setTimeout(async () => {
        timers.delete(timer);
        if (!active) return;
        try {
          const row = await Store.insert('messages',{group_id:groupId,user_id:member.id,text:lines[Math.floor(seed/teammates.length)%lines.length]});
          receive({type:'insert',row});
        } catch (error) { report(error); }
      },1000+seed%1001);
      timers.add(timer);
    }
    // 先保存訊息，再由發話者替不在聊天的真人組員寫通知。
    async function send(text) {
      if (!text || !active || sending) return false;
      if (!ready) { status.textContent='訊息載入中，稍後再送出'; return false; }
      sending = true;
      try {
        const row = await Store.insert('messages',{group_id:groupId,user_id:user.id,text});
        receive({type:'insert',row});
        // 訊息已成功送出，獎勵失敗另外提示，避免要求重送訊息。
        await game.reward('chatFirstMessage',null,true).catch(report);
        scheduleReply();
        // 訊息已送出；通知失敗不要求重送，避免產生重複訊息。
        if (onMessage) { try { await onMessage(row); } catch (error) { report(error); } }
        return true;
      } catch (error) { report(error); return false; }
      finally { sending = false; }
    }
    // 成功送出後清空原輸入，保留送出途中繼續打的文字。
    async function submit(event) {
      event.preventDefault();
      const original = input.value, text = original.trim();
      if (!text) return;
      if (await send(text)) {
        if (input.value === original) input.value = '';
        if (active) input.focus();
      }
    }
    // 表情會送進聊天室，並讓自己的小人跳起來。
    function react(event) {
      const emoji = event.target.closest('button[data-reaction]')?.dataset.reaction;
      if (!emoji) return;
      jumpUntil = Date.now()+440;
      void send(emoji);
    }
    form.addEventListener('submit',submit);
    el.addEventListener('click',react);
    window.addEventListener('ga:game',renderLog);
    void initialize().catch(report);
    frame = requestAnimationFrame(draw);
    // 離開時取消訂閱、假回話與動畫，也處理尚未完成的初始化。
    return function unmountChat() {
      active = false;
      cancelSubscription?.();
      timers.forEach(timer => clearTimeout(timer));
      cancelAnimationFrame(frame);
      form.removeEventListener('submit',submit);
      el.removeEventListener('click',react);
      window.removeEventListener('ga:game',renderLog);
      if (typeof closeIcebreaker === 'function') closeIcebreaker();
    };
  }
  window.mountChat = mountChat;
})();
