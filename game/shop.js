(function () {
  const saleSlots = new Set(['hair', 'outfit', 'hat', 'acc']);
  const products = window.ITEMS.filter(item => item.price > 0 && saleSlots.has(item.slot));

  // 掛載商店，讓玩家試穿並購買商品。
  function mountShop(el) {
    const game = window.Game;
    let selected, busy=false, mounted=true;
    let toastTimer;
    el.innerHTML = `
      <section class="ga-wear">
        <div class="ga-wear-bar" style="justify-content:space-between">
          <h2>商店</h2><small>金幣 <strong data-balance></strong></small>
        </div>
        <canvas class="ga-wear-preview" width="320" height="180" role="img" aria-label="商品試穿預覽"></canvas>
        <p data-fitting aria-live="polite">目前造型</p>
        <div class="ga-wear-stock">${products.map(item => `
          <div class="ga-wear-product">
            <button type="button" data-fit="${item.id}" aria-pressed="false">
              <canvas width="40" height="40" aria-hidden="true"></canvas>
              <span>${item.name}<br>${item.price} 金幣</span>
            </button>
            <button type="button" data-buy="${item.id}" aria-label="購買 ${item.name}">購買</button>
          </div>`).join('')}</div>
        <p class="ga-wear-toast" role="status"></p>
      </section>`;
    const view = el.firstElementChild;
    const preview = view.querySelector('canvas').getContext('2d');
    const toast = view.querySelector('[role="status"]');
    const balance = view.querySelector('[data-balance]');
    const fitting = view.querySelector('[data-fitting]');
    const rows = [...view.querySelector('.ga-wear-stock').children].map((row, index) => ({
      item: products[index],
      fit: row.querySelector('[data-fit]'),
      buy: row.querySelector('[data-buy]'),
      thumbnail: row.querySelector('canvas').getContext('2d')
    }));

    // 依目前造型、試穿商品和擁有狀態更新所有商品。
    function refresh() {
      const {coins, owned} = game.get();
      const avatar = window.memberAvatar('me');
      balance.textContent = coins;
      fitting.textContent = selected ? `試穿 ${selected.name}` : '目前造型';
      preview.fillStyle = '#4B3F72';
      preview.fillRect(0, 0, 320, 180);
      window.drawAvatar(preview, selected ? {...avatar, wardrobe: null, [selected.slot]: selected.id} : avatar, 160, 154, 1, 0, 'down', true);
      for (const {item, fit, buy, thumbnail} of rows) {
        const owns = owned.includes(item.id);
        fit.setAttribute('aria-pressed', selected === item);
        buy.disabled = owns;
        buy.textContent = owns ? '已擁有' : '購買';
        buy.setAttribute('aria-label', `${buy.textContent} ${item.name}`);
        thumbnail.clearRect(0, 0, 40, 40);
        window.drawAvatar(thumbnail, {...avatar, wardrobe: null, [item.slot]: item.id}, 20, 36, 0.375, 0, 'down', true);
      }
    }

    // 顯示短暫的購買提示。
    function notify(message) {
      clearTimeout(toastTimer);
      toast.textContent = message;
      toastTimer = setTimeout(() => { toast.textContent = ''; }, 2000);
    }

    // 試穿僅更新預覽，購買成功後才套用到共用造型。
    async function choose(event) {
      const button = event.target.closest('button');
      if (!button || busy) return;
      const item = products.find(product => product.id === (button.dataset.fit || button.dataset.buy));
      if (!item) return;
      if (button.hasAttribute('data-fit')) {
        selected = item;
        refresh();
        return;
      }
      const {coins, owned} = game.get();
      if (owned.includes(item.id)) return;
      if (coins < item.price) {
        notify(`還差 ${item.price - coins} 金幣`);
        return;
      }
      busy=true;
      try {
        const bought=await game.buy(item.id);
        if(!mounted)return;
        if(!bought){notify(game.get().owned.includes(item.id)?'已經擁有這個商品':`還差 ${Math.max(0,item.price-game.get().coins)} 金幣`);return;}
        selected=undefined;
        await game.setAvatar({[item.slot]:item.id});
        if(mounted)notify(`已換上${item.name}`);
      }catch(error){if(mounted)notify(error.message);}
      finally{busy=false;}

    }

    refresh();
    view.addEventListener('click', choose);
    window.addEventListener('ga:game', refresh);
    // 離開商店時解除監聽並停止提示。
    return function unmount() {
      mounted=false;
      clearTimeout(toastTimer);
      view.removeEventListener('click', choose);
      window.removeEventListener('ga:game', refresh);
    };
  }

  window.mountShop = mountShop;
})();
