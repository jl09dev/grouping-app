// 由 browser.mjs 的 GROUP 測試呼叫；使用同一個新測試班級。
import assert from 'node:assert/strict';
export async function delivery(page,ctx,log) {
  const loc=s=>page.locator(s);
  await loc('a[href="#tasks"]').click();
  await loc('[data-finish]').click();
  await loc('[data-action=view-simple]').first().click();
  await loc('[data-action=suggest]').click();
  await page.waitForFunction(()=>state.teamTasks?.length && state.teamTasks.every(t=>state.assignments[t.id]));
  const taskId=await page.evaluate(()=>state.teamTasks.find(t=>t.stage===state.currentStage).id);
  await loc('select[data-task="'+taskId+'"]').selectOption('me');
  await page.waitForFunction(id=>state.assignments[id]==='me',taskId);
  await loc('[data-action=project]').click();
  // data-simple-check 指向目前階段的待辦，用實際負責人的任務名稱選取。
  const mine=await page.evaluate(()=>state.teamTasks.filter(t=>t.stage===state.currentStage && state.assignments[t.id]==='me').map(t=>t.name));
  for(const name of mine){
    const section=loc('.simple-task').filter({has:page.getByRole('heading',{name,exact:true})});
    const count=await section.locator('input').count();
    assert(count>0);
    for(let i=0;i<count;i++){
      const checkbox=section.locator('input').nth(i);
      await checkbox.check();
      await page.evaluate(()=>workOperations);
      assert(await checkbox.isChecked());
    }
  }
  const button=loc('[data-action=simple-deliver]');
  const balance=await page.evaluate(()=>Game.get().coins);
  await ctx.setOffline(true);
  try{
    await button.click();
    await page.waitForFunction(()=>/fetch|網路|連線/i.test(document.querySelector('#toast')?.textContent||''));
    log('離線繳交提示',await loc('#toast').innerText());
  }finally{await ctx.setOffline(false);}
  await button.click();await page.waitForFunction(()=>document.querySelector('#toast')?.textContent.includes('已繳交'));
  const rows=await page.evaluate(async()=> (await Store.list('reward_log',{user_id:flow.user.id})).filter(r=>r.reward_key.startsWith('taskDelivered:')).map(r=>r.amount));
  assert.deepEqual(rows,mine.map(()=>30));log('交付前金幣',balance,'交付獎勵',rows);
}
