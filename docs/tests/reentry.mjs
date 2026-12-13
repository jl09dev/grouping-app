// repo 根目錄執行 node docs/tests/reentry.mjs。Chrome 與 NODE_PATH 同 browser.mjs。
// 兩寬各嘗試一次 TEST，桌機另嘗試一次 GROUP，合計最多三個新班級。
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const browser=await chromium.launch({channel:'chrome'});
try {
  for(const width of [1280,390]){
    const page=await browser.newPage({viewport:{width,height:900}});
    page.on('console',m=>{if(m.type()==='error')console.log(width,'console',m.text());});
    page.on('pageerror',e=>console.log(width,'pageerror',e.message));
    page.on('requestfailed',r=>console.log(width,'network',new URL(r.url()).pathname,r.failure().errorText));
    page.on('response',r=>{if(r.status()>=400)console.log(width,'http',r.status(),new URL(r.url()).pathname);});
    try{
      await page.goto('https://jl09dev.github.io/grouping-app/');
      const loc=s=>page.locator(s);
      const guest=async()=>{
        await loc('#display-name').fill('報告前訪客');
        const start=performance.now();
        await loc('[data-flow=signin] button').click();
        await loc('[data-action=signout]').waitFor();await page.waitForFunction(()=>!flow.busy);
        return ((performance.now()-start)/1000).toFixed(2);
      };
      await guest();
      for(const entry of width===1280?['訪客','GROUP','TEST']:['訪客','TEST']){
        await loc('[data-action=signout]').click();
        await loc('#test-code').waitFor();await page.waitForFunction(()=>!flow.busy);
        if(entry==='訪客'){console.log(width,'訪客 秒',await guest());continue;}
        await loc('#test-code').fill(entry);
        const start=performance.now();
        await loc('[data-flow=test] button').click();
        const goal=loc(entry==='TEST'?'[data-action=start]':'#group .member').first();
        await goal.waitFor({timeout:60000});
        console.log(width,entry,'秒',((performance.now()-start)/1000).toFixed(2));
        await page.waitForFunction(()=>!flow.busy);
      }
    }catch(e){
      process.exitCode=1;
      console.log(width,'中斷',e.message,await page.locator('#flow-error').allTextContents());
      await page.screenshot({path:'docs/tests/reentry-'+width+'.png'});
    }finally{await page.close();}
  }
}finally{await browser.close();}
