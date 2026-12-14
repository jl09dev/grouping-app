// repo 根目錄執行 node docs/tests/game.mjs，NODE_PATH 與 Chrome 設定同 browser.mjs。
import {createRequire} from 'node:module';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({channel:'chrome'});
try {
  const page=await browser.newPage();
  const scripts=['data/items.js','game/store.js','game/core.js','data/roles.js','game/icebreaker.js'];
  await page.route('http://localhost/**',async route=>{
    const file=new URL(route.request().url()).pathname.slice(1);
    if(scripts.includes(file)) return route.fulfill({contentType:'text/javascript',body:readFileSync(file)});
    await route.fulfill({contentType:'text/html',body:'<script>window.CONFIG={BACKEND:"local"}</script>'+scripts.map(f=>'<script src="/'+f+'"></script>').join('')});
  });
  await page.goto('http://localhost/');
  await page.evaluate(async()=>Game.initialize(await Store.signIn('本機驗收')));
  const reward=(type,key)=>page.evaluate(([t,k])=>Game.reward(t,k,true),[type,key]);
  const expected=await page.evaluate(()=>window.REWARDS);
  assert.equal(await reward('todoChecked','step'),expected.todoChecked);
  assert.equal(await reward('todoChecked','step'),0);
  await page.reload();
  await page.evaluate(async()=>Game.initialize(await Store.currentUser()));
  assert.equal(await reward('todoChecked','step'),0);
  assert.equal(await page.evaluate(()=>Game.get().coins),expected.todoChecked);
  console.log('G1 通過');
  for(let i=0;i<4;i++) assert.equal(await reward('minigameWin',String(i)),i<3?expected.minigameWin:0);
  console.log('G2 通過');
  for(const type of ['todoChecked','taskDelivered','stageHandoff']) assert.equal(await reward(type,'amount'),expected[type]);
  console.log('G3 通過',expected.todoChecked,expected.taskDelivered,expected.stageHandoff);
  const marker='<b>測試組員</b>';
  await page.evaluate(name=>{
    const panel=document.body.appendChild(document.createElement('section'));
    window.mountIcebreaker(panel,[{id:'me',name,roles:['PL']},{id:'s2',name:'夥伴',roles:['CO']}],()=>{});
  },marker);
  await page.locator('#ib-start').click();
  for(let i=0;i<3;i++) await page.locator('.ib-opt:enabled').first().click();
  await page.locator('#ib-finish').waitFor();
  assert((await page.locator('#ib-body').innerText()).includes(marker));
  assert.equal(await page.locator('#ib-body b').count(),0);
  console.log('S0 破冰角色介紹把標記顯示為純文字（本機）');
}finally{await browser.close();}
