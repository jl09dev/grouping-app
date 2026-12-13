// repo 根目錄執行 node docs/tests/browser.mjs；NODE_PATH 指向外部 Playwright 的 node_modules。
// 使用已安裝的 Chrome。每個寬度最多嘗試 TEST 兩次、GROUP 三次。正式站累計上限 15，重跑前核對紀錄。
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {delivery} from './delivery.mjs';
const fresh=process.argv.includes('--fresh-group');
const {chromium} = createRequire(import.meta.url)('playwright');
const browser = await chromium.launch({channel:'chrome'});
const url = 'https://jl09dev.github.io/grouping-app/';
const seconds = start => ((performance.now()-start)/1000).toFixed(2);
try {
  for (const width of [1280,390]) {
    const ctx = await browser.newContext({viewport:{width,height:width===390?844:900}});
    const page = await ctx.newPage();
    page.setDefaultTimeout(25000);
    let chatAttempted=false;
    const log = (...args) => console.log(width,...args);
    log('Chrome',browser.version());
    page.on('console',m=>{if(m.type()==='error') log('console',m.text());});
    page.on('pageerror',e=>log('pageerror',e.message));
    page.on('response',r=>{if(r.status()>=400) log('http',r.status(),new URL(r.url()).pathname);});
    page.on('requestfailed',r=>log('network',new URL(r.url()).pathname,r.failure().errorText));
    const loc = s => page.locator(s);
    async function run(id,fn) {
      try {await fn(); log(id,'通過');return true;}
      catch(e){process.exitCode=1;log(id,'中斷',e.message,await loc('#flow-error').allTextContents());return false;}
    }
    for(let i=0;i<3;i++) await run('P1',async()=>{
      const start=performance.now();
      await page.goto(url,{waitUntil:'commit'});
      await loc('#test-code').fill('');log('P1 秒',seconds(start));
    });
    async function enter(code) {
      await loc('#test-code').fill(code);
      const start=performance.now();
      await loc('[data-flow=test] button').click();
      const goal=loc(code==='TEST'?'[data-action=start]':'#group .member').first();
      await page.waitForFunction(()=>!flow.busy,null,{timeout:90000});
      await goal.or(loc('#flow-error:not(:empty)')).first().waitFor({timeout:60000});
      assert(await goal.isVisible(),(await loc('#flow-error').allTextContents()).join(' '));
      log(code,'秒',seconds(start));
    }
    async function logout() {
      await loc('[data-action=signout]').click();
      await loc('#test-code').waitFor();
    }
    if(!fresh) await run('E2E-1',async()=>{
      await enter('TEST');await loc('[data-action=start]').click();
      for(let i=1;i<=12;i++){
        await page.getByText('第 '+i+' 題，共 12 題',{exact:true}).waitFor();
        await loc('[data-answer="0"]').click();
      }
      await page.getByText('你的團隊角色',{exact:true}).waitFor();
      await loc('[data-action=ready]').click();await loc('#group .member').first().waitFor();
    });
    if(process.argv.includes('--after-guest')) {
      await loc('#display-name').fill('報告前訪客');await loc('[data-flow=signin] button').click();
      await loc('[data-action=signout]').waitFor();await page.waitForFunction(()=>!flow.busy);
    }
    for(const entry of (fresh?['GROUP']:['TEST','GROUP','訪客','GROUP','GROUP'])){
      const signedIn=await loc('[data-action=signout]').isVisible();
      if(signedIn && !await run('登出',logout)) break;
      if(entry==='訪客'){
        await run('訪客',async()=>{
          await loc('#display-name').fill('報告前測試');
          const start=performance.now();await loc('[data-flow=signin] button').click();
          await loc('[data-action=signout]').waitFor();log('訪客 秒',seconds(start));
        });continue;
      }
      if(!await run('進入 '+entry,()=>enter(entry)) || entry==='TEST') continue;
      if(chatAttempted) continue;
      chatAttempted=true;
      await run('E2E-4',async()=>{
        const before=await page.evaluate(()=>[flow.classroom.id,state.groups.map(g=>g.map(m=>m.id))]);
        await page.reload();await loc('#group .member').first().waitFor();
        assert.deepEqual(await page.evaluate(()=>[flow.classroom.id,state.groups.map(g=>g.map(m=>m.id))]),before);
      });
      await run('E2E-2',async()=>{
        await loc('a[href="#chat"]').click();await loc('#ib-start').click();
        for(let i=0;i<3;i++) await loc('.ib-opt:enabled').first().click();
        await loc('.ib-face').first().waitFor();let reads=0;
        const chatReady=page.waitForResponse(r=>new URL(r.url()).pathname.endsWith('/messages') && r.request().method()==='GET' && r.ok() && ++reads===2);
        await loc('#ib-finish').click();await (await chatReady).finished();
        const input=loc('[name=message]'), msg='報告前 <b>聊天</b> 測試 '+width;
        await input.fill(msg);await loc('.chat-compose button').click();
        await page.getByText(msg,{exact:true}).first().waitFor();
        await page.screenshot({path:'docs/tests/chat-'+width+'.png'});
      });
      await run('R2',async()=>{
        const msg='復線測試 '+width;
        await loc('[name=message]').fill(msg);
        await ctx.setOffline(true);
        try{
          await loc('.chat-compose button').click();
          await loc('.chat-status:not(:empty)').waitFor();
          log('離線提示',await loc('.chat-status').innerText());
        }finally{await ctx.setOffline(false);}
        await loc('[name=message]').fill(msg);await loc('.chat-compose button').click();
        await page.getByText(msg,{exact:true}).first().waitFor();
        await page.reload();await page.getByText(msg,{exact:true}).first().waitFor();
        assert.equal(await page.getByText(msg,{exact:true}).count(),1);
      });
      await run('R1',()=>delivery(page,ctx,log));
    }
    await ctx.close();
  }
}finally{await browser.close();}
