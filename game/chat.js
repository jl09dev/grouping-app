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

  // 顯示組內聊天室，離開分頁後停止畫面更新。
  function mountChat(el, members) {
    const game = window.Game, current = game.get();
    const number = Number(el.dataset.groupNumber);
    const room = number + ':' + members.map(member => member.id).sort().join(',');
    const byId = new Map(members.map(member => [member.id,member]));
    const teammates = members.filter(member => member.id !== 'me');
    let frame, lastRendered, jumpUntil = 0, replyCount = 0;
    el.innerHTML = [
      '<div id="icebreaker-slot"></div>',
      '<article class="card chat-square"><h2>聊天廣場</h2><canvas width="320" height="112" role="img" aria-label="組員的像素小人與對話泡泡"></canvas></article>',
      '<div class="card"><div class="chat-log" role="log" aria-label="組內訊息" tabindex="0"></div>',
      '<form class="chat-compose"><input name="message" type="text" aria-label="輸入訊息" placeholder="輸入訊息" maxlength="160" autocomplete="off"><button class="btn-primary" type="submit">送出</button></form>',
      '<div class="chat-reactions"><button class="btn-secondary" type="button" data-reaction="👍" aria-label="讚">👍</button><button class="btn-secondary" type="button" data-reaction="😂" aria-label="笑">😂</button><button class="btn-secondary" type="button" data-reaction="🔥" aria-label="火熱">🔥</button><button class="btn-secondary" type="button" data-reaction="🙏" aria-label="感謝">🙏</button></div></div>'
    ].join('');
    const slot = el.querySelector('#icebreaker-slot');
    let closeIcebreaker;
    if (typeof window.mountIcebreaker === 'function') closeIcebreaker = window.mountIcebreaker(slot,members);
    else slot.innerHTML = '<div class="card">破冰小遊戲即將開放</div>';

    const ctx = el.querySelector('.chat-square canvas').getContext('2d');
    ctx.imageSmoothingEnabled = false;
    const log = el.querySelector('.chat-log'), form = el.querySelector('form');
    const input = form.elements.namedItem('message');

    // 透過遊戲核心保存訊息，最多保留最新 50 則。
    function append(from,text) {
      current.chat = current.chat.concat({room,from,text,time:Date.now()}).slice(-50);
      game.save();
    }

    current.chatRoomsVisited ??= {};
    if (!current.chatRoomsVisited[room]) {
      current.chatRoomsVisited[room] = true;
      append('system','歡迎來到第 '+number+' 組！先跟大家打聲招呼吧');
    }

    // 畫出安全的文字訊息與小人頭像。
    function renderLog() {
      if (lastRendered === current.chat) return;
      lastRendered = current.chat;
      const entries = document.createDocumentFragment();
      for (const entry of current.chat.filter(item => item.room === room)) {
        const member = byId.get(entry.from);
        const row = document.createElement('div');
        row.className = 'chat-entry' + (entry.from==='me'?' chat-mine':'') + (!member?' chat-system':'');
        if (member) {
          const portrait = document.createElement('canvas');
          portrait.width = portrait.height = 16;
          portrait.setAttribute('aria-hidden','true');
          window.drawAvatar(portrait.getContext('2d'),window.memberAvatar(member.id),8,16);
          row.append(portrait);
        }
        const bubble = document.createElement('div');
        const name = document.createElement('strong'), text = document.createElement('p');
        name.textContent = member?.name || '系統';
        text.textContent = entry.text;
        bubble.append(name,text);
        row.append(bubble);
        entries.append(row);
      }
      log.replaceChildren(entries);
      log.scrollTop = log.scrollHeight;
    }

    // 每位組員至少有一格站位，最近 3 秒發出的訊息會冒泡。
    function draw() {
      const now = Date.now(), count = members.length;
      const recent = new Map();
      for (const entry of current.chat) {
        if (entry.room===room && now-entry.time<3000) recent.set(entry.from,entry.text);
      }
      ctx.fillStyle = '#8CC56B';
      ctx.fillRect(0,0,320,112);
      ctx.fillStyle = '#5E9E4B';
      for (let x=4;x<320;x+=16) ctx.fillRect(x,16+(x*7)%13,4,2);
      ctx.fillStyle = '#CDB67E';
      ctx.fillRect(0,68,320,30);
      ctx.fillStyle = '#E8D7A8';
      ctx.fillRect(0,70,320,26);
      ctx.font = '12px "Cubic 11",sans-serif';
      ctx.textAlign = 'center';
      members.forEach((member,index) => {
        const x = Math.round((index+0.5)*320/count);
        const jump = member.id==='me' && now<jumpUntil ? Math.round(Math.sin((jumpUntil-now)/440*Math.PI)*11) : 0;
        const feet = 86-jump;
        window.drawAvatar(ctx,window.memberAvatar(member.id),x,feet,2,0,'down');
        ctx.fillStyle = '#3B2615';
        ctx.fillText(member.name,x,108);
        if (!recent.has(member.id)) return;
        const chars = Array.from(recent.get(member.id));
        const shown = chars.length>3?chars.slice(0,2).join('')+'…':chars.join('');
        const width = Math.min(40,Math.ceil(ctx.measureText(shown).width)+6);
        const y = feet-50;
        ctx.fillRect(x-Math.floor(width/2),y,width,14);
        ctx.fillRect(x-2,y+14,4,3);
        ctx.fillStyle = '#F6E7C1';
        ctx.fillRect(x-Math.floor(width/2)+1,y+1,width-2,12);
        ctx.fillStyle = '#3B2615';
        ctx.fillText(shown,x,y+11);
      });
      frame = requestAnimationFrame(draw);
    }

    // 發送訊息後，挑一位假組員在 1 到 2 秒內依主要角色回答。
    function send(text) {
      if (!text || game.get() !== current) return;
      append('me',text);
      game.reward('chatFirstMessage',null,true);
      if (!teammates.length) return;
      const seed = Date.now()+replyCount++;
      const member = teammates[seed%teammates.length];
      const lines = replies[member.roles[0]];
      if (!lines) return;
      setTimeout(() => {
        if (game.get() === current) append(member.id,lines[Math.floor(seed/teammates.length)%lines.length]);
      },1000+seed%1001);
    }

    // 送出表單並保留鍵盤輸入焦點。
    function submit(event) {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      send(text);
      input.value = '';
      input.focus();
    }

    // 表情會送進聊天室，並讓玩家小人跳起來。
    function react(event) {
      const emoji = event.target.closest('button[data-reaction]')?.dataset.reaction;
      if (!emoji) return;
      jumpUntil = Date.now()+440;
      send(emoji);
    }

    form.addEventListener('submit',submit);
    el.addEventListener('click',react);
    window.addEventListener('ga:game',renderLog);
    renderLog();
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      form.removeEventListener('submit',submit);
      el.removeEventListener('click',react);
      window.removeEventListener('ga:game',renderLog);
      if (typeof closeIcebreaker === 'function') closeIcebreaker();
    };
  }

  window.mountChat = mountChat;
})();

