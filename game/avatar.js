(function () {
  const items = window.ITEMS;
  const slots = window.AVATAR_SLOTS;
  const ink = '#3B2615', light = '#F6F6F6', gold = '#FFD45C';

  // 依編號選出固定造型，讓同一位組員在各畫面都長得一樣。
  function memberAvatar(id) {
    if (id === 'me') return window.Game.get().avatar;
    const saved=window.Game.avatarFor(id);
    if(saved)return saved;
    let number = 0;
    for (const char of String(id)) number = (number * 31 + char.charCodeAt(0)) >>> 0;
    return Object.fromEntries(slots.map(slot => {
      const options = items.filter(item => item.slot === slot.id);
      const choice = options[number % options.length];
      number = Math.floor(number / options.length);
      return [slot.id,choice.id];
    }));
  }

  // 畫出 16×16 角色，座標是腳底中心。
  function drawAvatar(ctx, avatar, x, y, scale=1, frame=0, facing='down') {
    ctx.imageSmoothingEnabled = false;
    const left = Math.round(x - 8 * scale), top = Math.round(y - 16 * scale);
    const side = facing === 'left' || facing === 'right', back = facing === 'up';
    const color = slot => items.find(item => item.id === avatar[slot])?.color || ink;
    const skin = color('skin'), hair = color('hair'), cloth = color('outfit');
    function pixel(px,py,w,h,fill=ink) {
      const dx = facing === 'left' ? 16-px-w : px;
      ctx.fillStyle = fill;
      ctx.fillRect(left+dx*scale,top+py*scale,w*scale,h*scale);
    }

    pixel(3,1,10,7); pixel(4,0,8,9);
    pixel(4,2,8,5,skin); pixel(5,7,6,1,skin);
    pixel(4,1,8,2,hair); pixel(3,3,2,3,hair);
    if (back) pixel(4,2,8,6,hair);
    else if (side) {
      pixel(4,3,3,4,hair); pixel(11,4,1,1);
    } else {
      pixel(6,4,1,1); pixel(10,4,1,1); pixel(8,6,1,1);
    }
    if (avatar.hair === 'hair-long') { pixel(3,5,2,5,hair); pixel(11,5,2,5,hair); }
    if (avatar.hair === 'hair-bun') { pixel(2,0,3,2,hair); pixel(1,1,2,2,hair); }
    if (avatar.hair === 'hair-spiky') { pixel(5,0,1,3,hair); pixel(8,0,1,3,hair); pixel(11,0,1,2,hair); }

    pixel(3,9,10,4); pixel(4,8,8,6); pixel(5,9,6,4,cloth);
    pixel(4,10,1,2,skin); pixel(11,10,1,2,skin);
    if (avatar.outfit === 'outfit-hoodie') pixel(7,10,2,3,ink);
    if (avatar.outfit === 'outfit-tee') pixel(6,10,2,1,light);
    if (avatar.outfit === 'outfit-suit' && !back) { pixel(7,9,2,3,light); pixel(8,10,1,2,ink); }
    if (avatar.outfit === 'outfit-lab' && !back) pixel(8,10,1,3,ink);
    pixel(side ? 5 : 7,10,1,2,cloth);
    pixel(5+(side && frame ? 1 : 0),14,2,frame ? 1 : 2);
    pixel(9-(side && frame ? 1 : 0),14,2,frame ? 2 : 1);

    if (avatar.hat === 'hat-cap') { pixel(4,0,8,2,color('hat')); if (!back) pixel(9,2,5,1,color('hat')); }
    if (avatar.hat === 'hat-crown') { pixel(4,1,8,2,color('hat')); for (const px of [4,7,11]) pixel(px,0,1,2,gold); }
    if (avatar.hat === 'hat-grad') { pixel(2,0,12,2,color('hat')); pixel(6,2,5,1); if (!back) pixel(12,2,1,2,gold); }
    if (avatar.acc === 'acc-glasses' && !back) {
      if (side) pixel(10,3,3,1);
      else { pixel(5,3,7,1); pixel(5,4,1,2); pixel(7,4,1,2); pixel(9,4,1,2); pixel(11,4,1,2); }
    }
    if (avatar.acc === 'acc-laptop') { pixel(10,9,5,4); pixel(11,10,3,2,color('acc')); }
    if (avatar.acc === 'acc-coffee') { pixel(11,9,4,4); pixel(12,10,2,2,color('acc')); pixel(11,9,4,1,light); }
  }

  // 顯示部件、價格與即時試穿。
  function mountAvatarEditor(el, onFinish) {
    const game = window.Game;
    const draft = {...game.get().avatar};
    let active = slots[0].id, preview = draft, animation, busy=false, mounted=true, dirty=false;
    el.innerHTML = '<div class="card"><h2>換裝屋</h2><div class="avatar-editor-layout"><canvas width="112" height="112" aria-label="小人大預覽"></canvas><div class="avatar-choices"></div></div><div class="stack"><button class="btn-secondary" type="button" data-shuffle>隨機搭配</button><button class="btn-primary" type="button" data-finish>完成，進入街道</button></div></div>';
    const canvas = el.querySelector('canvas'), ctx = canvas.getContext('2d');
    const choices = el.querySelector('.avatar-choices');
    const balance=document.createElement('p');balance.setAttribute('aria-live','polite');
    choices.before(balance);

    // 重畫分類和部件縮圖。
    function showChoices() {
      balance.textContent='金幣：'+game.get().coins;
      choices.innerHTML = '<div class="avatar-tabs" aria-label="部件分類">' + slots.map(slot =>
        '<button class="btn-secondary ' + (slot.id===active?'selected':'') + '" data-slot="' + slot.id + '" aria-pressed="' + (slot.id===active) + '">' + slot.name + '</button>'
      ).join('') + '</div><div class="avatar-items">' + items.filter(item => item.slot===active).map(item => {
        const owns = game.get().owned.includes(item.id);
        return '<button class="btn-secondary ' + (draft[active]===item.id?'selected':'') + '" data-item="' + item.id + '" aria-pressed="' + (draft[active]===item.id) + '"><canvas width="24" height="24" aria-hidden="true"></canvas><span>' + item.name + '</span>' + (owns?'':'<small><i class="pixel-lock" aria-hidden="true"></i> ' + item.price + ' 金幣</small>') + '</button>';
      }).join('') + '</div><p class="muted avatar-hint" aria-live="polite"></p>';
      choices.querySelectorAll('[data-item]').forEach(button => {
        const item = items.find(i => i.id === button.dataset.item);
        drawAvatar(button.querySelector('canvas').getContext('2d'),{...draft,[active]:item.id},12,20);
      });
    }

    // 依時間交替步伐。
    function animate(time) {
      ctx.clearRect(0,0,112,112);
      ctx.fillStyle = '#E3CC97';
      ctx.fillRect(16,97,80,9);
      drawAvatar(ctx,preview,56,102,6,Math.floor(time/150)%2,'down');
      animation = requestAnimationFrame(animate);
    }

    // 操作部件分類、部件或完成按鈕。
    async function choose(event) {
      const button = event.target.closest('button');
      if (!button || busy) return;
      if (button.dataset.slot) {
        active = button.dataset.slot;
        preview = draft;
        showChoices();
      } else if (button.dataset.item) {
        const id = button.dataset.item;
        if (game.get().owned.includes(id)) {
          dirty=true;
          draft[active] = id;
          preview = draft;
          showChoices();
        } else {
          preview = {...draft,[active]:id};
          const hint=choices.querySelector('.avatar-hint');
          hint.textContent = '此部件尚未擁有，目前只預覽。';
          const buy=document.createElement('button');buy.type='button';buy.className='btn-secondary';
          buy.dataset.buy=id;buy.textContent='購買（'+items.find(item=>item.id===id).price+' 金幣）';hint.append(buy);
        }
      } else if (button.dataset.buy) {
        busy=true;
        try {
          const bought=await game.buy(button.dataset.buy);
          if(!mounted)return;
          if(bought){showChoices();choices.querySelector('.avatar-hint').textContent='已購買，可選取穿戴。';}
          else choices.querySelector('.avatar-hint').textContent=game.get().owned.includes(button.dataset.buy)?'已經擁有這個部件。':'還差 '+Math.max(0,items.find(item=>item.id===button.dataset.buy).price-game.get().coins)+' 金幣';
        } catch(error) {
          if(mounted)choices.querySelector('.avatar-hint').textContent=error.message;
          window.dispatchEvent(new CustomEvent('ga:game-error',{detail:error}));
        }
        finally {busy=false;}
      } else if (button.hasAttribute('data-shuffle')) {
        dirty=true;
        const seed = Math.floor(performance.now());
        for (const [index,slot] of slots.entries()) {
          const available = items.filter(i => i.slot===slot.id && game.get().owned.includes(i.id));
          draft[slot.id] = available[(seed+index)%available.length].id;
        }
        preview = draft;
        showChoices();
      } else if (button.hasAttribute('data-finish')) {
        busy=true;
        try {
          await game.setAvatar(draft);
          await game.reward('finishAvatar',null,true).catch(error=>window.dispatchEvent(new CustomEvent('ga:game-error',{detail:error})));
          if(mounted)onFinish();
        } catch(error) {
          if(mounted)choices.querySelector('.avatar-hint').textContent=error.message;
          window.dispatchEvent(new CustomEvent('ga:game-error',{detail:error}));
        }
        finally {busy=false;}
      }
    }

    // 同帳號另一個分頁更新時重畫所有權；未修改的草稿跟隨已儲存穿搭。
    function sync() {
      if(!mounted)return;
      if(!dirty){Object.assign(draft,game.get().avatar);preview=draft;}
      showChoices();
    }
    showChoices();
    animation = requestAnimationFrame(animate);
    el.addEventListener('click',choose);
    window.addEventListener('ga:game',sync);
    return () => {
      mounted=false;
      cancelAnimationFrame(animation);
      el.removeEventListener('click',choose);
      window.removeEventListener('ga:game',sync);
    };
  }

  window.drawAvatar = drawAvatar;
  window.memberAvatar = memberAvatar;
  window.mountAvatarEditor = mountAvatarEditor;
})();
