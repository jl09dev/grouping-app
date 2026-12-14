// ===== 共用工具 =====
const roles = window.ROLES, questions = window.QUESTIONS, students = window.STUDENTS;
const stages = window.STAGES, reminders = window.ROLE_REMINDERS;
const stageGuides = window.STAGE_GUIDES;
const categories = {think:'思考型',people:'人際型',action:'行動型'};
const paths = {chat:'M3 4h18v12H10l-5 4v-4H3ZM7 9h2m2 0h2m2 0h2',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-2a8 8 0 0 1 16 0v2',people:'M9 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM2 21v-2a7 7 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8M18 15a6 6 0 0 1 4 6',list:'M8 6h14M8 12h14M8 18h14M2 6h2M2 12h2M2 18h2',check:'m5 12 4 4L19 6',warn:'M12 5v9M12 17v2',back:'m14 5-7 7 7 7M7 12h14',lock:'M6 11h12v10H6ZM8 11V7a4 4 0 0 1 8 0v4',bulb:'M9 18h6M9 22h6M9 15c-7-6-3-13 3-13s10 7 3 13v3H9Z',upload:'M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6'};
// 建立統一線條圖示。
function icon(name){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"></path></svg>`;}
// 安全顯示文字。
function esc(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
// 取得角色資料。
function role(id){return roles.find(r=>r.id===id);}
// 建立角色像素頭像的畫布。
function rolePortrait(id,size,fallback,classes='') {
  return `<span class="role-portrait portrait-${size} ${classes}"><canvas width="16" height="16" role="img" aria-label="${esc(role(id).name)}" data-portrait="${esc(id)}">${esc(fallback)}</canvas></span>`;
}
// 將現有角色卡與組員頭像畫成像素圖。
function paintPortraits() {
  const group = members();
  document.querySelectorAll('[data-portrait]').forEach(canvas => {
    const member = canvas.closest('.member');
    const index = member ? Array.from(member.parentElement.querySelectorAll('.member')).indexOf(member) : -1;
    const id = index < 0 ? 'role-'+canvas.dataset.portrait : group[index]?.id;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0,0,16,16);
    window.drawAvatar(ctx,window.memberAvatar(id),8,16);
  });
}
// 建立初始狀態。
function initialState(){return {answers:[],result:null,quizStarted:false,question:0,groupSize:5,groups:[],assignments:{},teamTasks:null,step:'A',currentStage:stages[0].id,checks:{},uploaded:false,meetingDone:false,method:null,mood:'',error:''};}
// 讀取保存資料。
function readState() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(viewKey()) || '{}');
    const restored = {...initialState(),...saved};
    if (saved.meetingDone === undefined && restored.step === 'B' && restored.currentStage &&
        !(restored.teamTasks ?? copyTaskTemplate()).some(task => task.stage === restored.currentStage && restored.assignments[task.id] === 'me')) {
      // 舊版協助待辦的文案不同，清除該階段的勾選。
      delete restored.checks[restored.currentStage];
    }
    return restored;
  } catch {
    return initialState();
  }
}
const flow = {user:null, classroom:null, member:null, roster:[], profiles:[], groupRows:[],
  view:'home', loaded:false, busy:false, redirecting:false, classChoices:[], error:'', subscriptions:[], generation:0};
let state=initialState(), answerTimer, toastTimer;
let taskDraft=null, taskErrors={}, restoringTasks=false;
// 登入頁目前選的身分：學生、老師或測試，預設學生。
let loginRole='student';
// 保存目前資料。
function save(){try{const {teamTasks,assignments,checks,currentStage,...view}=state;sessionStorage.setItem(viewKey(),JSON.stringify(view));}catch{toast('瀏覽器無法保存資料');}}
// 畫面進度依使用者與班級隔離，正式資料一律經由 Store 保存。
function viewKey(){return `ga_view_${flow.user?.id || 'guest'}_${flow.classroom?.id || 'home'}`;}
// 顯示兩秒提示。
function toast(message,ms=2000){const el=document.querySelector('#toast');el.textContent=message;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,ms);}
// 建立文字按鈕。
function button(text,action,style='btn-primary'){return `<button class="${style}" data-action="${action}">${text}</button>`;}
// 顯示角色標籤。
function tags(ids){return ids.map((id,i)=>`<span class="tag ${i===0?'tag-strong':''}">${esc(role(id).name)}</span>`).join('');}
// 比較學生編號並將本人排最後。
function compareIds(a,b){return a.id===b.id?0:a.id==='me'?1:b.id==='me'?-1:a.id.localeCompare(b.id);}
// 清除分工資料。
function clearTasks(){
  const game = window.Game.get();
  if (game.street || game.pos.x || game.pos.y) {
    game.street = null;
    game.pos = {x:0,y:0};
    game.streetRun = (game.streetRun || 0)+1;
    window.Game.save();
  }
  state.teamTasks=null;resetTaskEditor();state.assignments={};state.step='A';state.currentStage=stages[0].id;state.checks={};state.uploaded=false;state.meetingDone=false;state.mood='';state.error='';}
// 切換分頁。
function navigate(tab){location.hash=tab;render();window.scrollTo(0,0);}
// 取得目前組員。
function members(){return state.groups.find(g=>g.some(m=>m.id==='me'))||[];}
// 計算每人的工作量。
function workloads(taskList,assignments,group){return Object.fromEntries(group.map(m=>[m.id,taskList.reduce((sum,t)=>sum+(assignments[t.id]===m.id?t.effort:0),0)]));}
// 顯示空狀態。
function empty(message,label,target,symbol){return `<div class="empty">${icon(symbol)}<h2>${message}</h2><p class="muted">${target==='quiz'?'完成測驗後，了解你的團隊角色。':'先找到互補的組員。'}</p>${button(label,'go-'+target)}</div>`;}
// ===== 測驗 =====
// 根據答案計分並按原始角色順序處理同分。
function scoreQuiz(answers){const scores=Object.fromEntries(roles.map(r=>[r.id,0]));questions.forEach((q,i)=>{const option=q.options[answers[i]];if(option)scores[option.role]++;});const sorted=roles.slice().sort((a,b)=>scores[b.id]-scores[a.id]||roles.indexOf(a)-roles.indexOf(b));return {scores,myRoles:sorted.slice(0,scores[sorted[2].id]>=2?3:2).map(r=>r.id)};}
// 顯示測驗流程與結果。
function renderQuiz(){const el=document.querySelector('#quiz');if(state.result){const {scores,myRoles}=state.result;el.innerHTML='<h2>你的團隊角色</h2>'+myRoles.map((id,i)=>{const r=role(id);return `<article class="card">${rolePortrait(id,i===0?120:56,r.name.slice(-1))}<small>${i===0?'主要角色':'次要角色'}</small><div class="${i===0?'role-name':''}">${r.name}</div><small>${r.en}</small><p>${r.desc}</p><p class="muted">提醒：${r.watchOut}</p></article>`;}).join('')+`<p>你屬於：${categories[role(myRoles[0]).category]}</p><div class="card"><h2>9 種角色分數</h2>${roles.slice().sort((a,b)=>scores[b.id]-scores[a.id]||roles.indexOf(a)-roles.indexOf(b)).map(r=>`<div class="score"><span>${r.name}</span><div class="bar ${myRoles.includes(r.id)?'':'other'}"><span style="width:${scores[r.id]/4*100}%"></span></div><span>${scores[r.id]}</span></div>`).join('')}</div><div class="stack">${button('重新作答','restart','btn-secondary')}${button('準備分組','ready')}</div>`;return;}
if(!state.quizStarted){el.innerHTML=`<div class="card"><h2>團隊角色測驗</h2><p>12 題情境題，約 3 分鐘。沒有對錯，選最像你的做法。</p><p class="muted">角色分類參考 Belbin 團隊角色理論</p></div>${button('開始測驗','start')}`;return;}
const n=state.question,q=questions[n];el.innerHTML=`${n>0?button(icon('back')+' 上一題','previous','btn-ghost'):''}<p class="muted">第 ${n+1} 題，共 ${questions.length} 題</p><div class="progress"><span style="width:${(n+1)/questions.length*100}%"></span></div><h2>${esc(q.text)}</h2><div class="stack">${q.options.map((o,i)=>`<button class="option ${state.answers[n]===i?'selected':''}" data-answer="${i}" aria-pressed="${state.answers[n]===i}">${esc(o.text)}</button>`).join('')}</div>`;}
// ===== 分組 =====
// 按不同主角色種子與補缺分數進行確定性分組。
function formGroups(input,groupSize,groupCount){if(!input.length)return [];const count=Math.min(input.length,Math.max(1,groupCount ?? Math.floor(input.length/groupSize)));const capacities=Array.from({length:count},(_,i)=>Math.floor(input.length/count)+(i<input.length%count?1:0));const remaining=input.slice().sort(compareIds),groups=Array.from({length:count},()=>[]),seedRoles=new Set();groups.forEach(g=>{const seed=remaining.find(s=>!seedRoles.has(s.roles[0]))||remaining[0];g.push(seed);seedRoles.add(seed.roles[0]);remaining.splice(remaining.indexOf(seed),1);});while(remaining.length){groups.forEach((g,i)=>{if(g.length>=capacities[i]||!remaining.length)return;const coverage=new Set(g.flatMap(s=>s.roles)),types=new Set([...coverage].map(id=>role(id).category));
// 計算候選學生相對於目前組別的補缺分數。
const points=s=>s.roles.reduce((sum,id)=>sum+(coverage.has(id)?-2:10)+(types.has(role(id).category)?0:5),0);remaining.sort((a,b)=>points(b)-points(a)||compareIds(a,b));g.push(remaining.shift());});}return groups;}
// 計算組別角色及類型涵蓋。
function coverage(group){const ids=new Set(group.flatMap(m=>m.roles));return {roles:ids.size,types:new Set([...ids].map(id=>role(id).category))};}
// 產生同組原因。
function explanation(group){const c=coverage(group);return group.map(m=>`${esc(m.name)}負責${role(m.roles[0]).short}，`).join('')+`合起來涵蓋 ${c.roles} 種角色、${c.types.size} 種類型。`+(c.types.size<3?`這組比較少${Object.keys(categories).filter(k=>!c.types.has(k)).map(k=>categories[k]).join('、')}，分工時要特別注意。`:'');}
// 顯示老師設定與分組結果。
function renderGroup(){const el=document.querySelector('#group');
if(flow.classroom?.status !== 'grouped') {el.innerHTML=empty('先完成測驗，才能加入分組','去做測驗','quiz','people');return;}
if(isTeacher()){el.innerHTML=allGroups();return;}
const group=members(),c=coverage(group),recommended=c.roles>=6?'vertical':'parallel',method=state.method||recommended;el.innerHTML='';if(!group.length)return;el.innerHTML+=`<article class="card"><small>我的組別</small><h2>第 ${state.groups.indexOf(group)+1} 組</h2>${group.map(m=>`<div class="member">${rolePortrait(m.roles[0],40,m.name.slice(-1),m.id==='me'?'avatar me':'avatar')}<div><strong>${esc(m.name)}</strong><div>${tags(m.roles)}</div></div></div>`).join('')}<p class="section-gap">角色涵蓋 ${c.roles} / 9・類型涵蓋 ${c.types.size} / 3</p><h3>為什麼你們同一組？</h3><p>${explanation(group)}</p><h3>推薦的分工方式</h3><div class="row">${['vertical','parallel'].map(k=>button((k==='vertical'?'垂直分工':'平行分工')+(recommended===k?' <span class="tag">推薦</span>':''),'method-'+k,'btn-secondary '+(method===k?'selected':''))).join('')}</div><p class="section-gap">${method==='vertical'?'你們的角色差異大，適合依流程分段，每段交給最擅長的人。':'你們的角色比較相近，適合每人負責一塊、同時進行，最後再整合。'}</p></article><h2 class="section-gap">所有組別</h2>${state.groups.map((g,i)=>{const cv=coverage(g);return `<div class="card"><h3>第 ${i+1} 組・${g.length} 人</h3><p>${g.map(m=>esc(m.name)).join('、')}</p><small>角色涵蓋 ${cv.roles} / 9・類型涵蓋 ${cv.types.size} / 3</small></div>`;}).join('')}${button('開始組隊','go-chat')}`;}
// ===== 分工 =====
// 複製範本與巢狀陣列，讓每組可以獨立編輯。
function copyTaskTemplate() {
  return window.TASK_TEMPLATE.map(task => ({...task, fitRoles:[...task.fitRoles], steps:[...task.steps]}));
}
// 找出缺少任務的階段和缺少待辦的任務。
function taskSetupIssues(taskList) {
  return [
    ...stages.filter(stage => !taskList.some(task => task.stage === stage.id)).map(stage => `${stage.name}還沒有任務`),
    ...taskList.filter(task => !task.steps?.some(step => step.trim())).map(task => `${task.name}還沒有待辦步驟`)
  ];
}
// 回傳未認領、工作量與角色適配的檢查訊息。
function checkAssignments(taskList,assignments,group){const missing=taskList.filter(t=>!group.some(m=>m.id===assignments[t.id])).length;const messages=[{ok:!missing,text:missing?`還有 ${missing} 個任務沒人認領`:'所有任務都有人負責了'}];messages.push(...taskSetupIssues(taskList).map(text=>({ok:false,text})));const loads=workloads(taskList,assignments,group),sorted=group.slice().sort((a,b)=>loads[a.id]-loads[b.id]||compareIds(a,b));if(sorted.length&&loads[sorted[sorted.length-1].id]-loads[sorted[0].id]>=3)messages.push({ok:false,text:`${sorted[sorted.length-1].name} 的工作量明顯比較多，可以分一些給 ${sorted[0].name}`});group.filter(m=>!taskList.some(t=>assignments[t.id]===m.id)).forEach(m=>messages.push({ok:false,text:`${m.name} 還沒有認領任務`}));taskList.forEach(t=>{const owner=group.find(m=>m.id===assignments[t.id]);if(owner&&!owner.roles.some(id=>t.fitRoles.includes(id))){const fit=group.filter(m=>m.roles.some(id=>t.fitRoles.includes(id))).map(m=>m.name);messages.push({ok:false,text:`${t.name}：${owner.name} 的強項不太符合，${fit.length?`組內的 ${fit.join('、')} 可能更適合`:'組內沒有符合角色的組員'}`});}});return messages;}
// 顯示檢查狀態列。
function checkRows(messages){return messages.map(m=>`<div class="check-row"><span class="status-icon ${m.ok?'done':''}">${icon(m.ok?'check':'warn')}</span><span>${esc(m.text)}</span></div>`).join('');}
// 找出目前階段的本人任務或協助事項。
function stageGuide() {
  const ownTasks = (state.teamTasks || []).filter(task => task.stage === state.currentStage)
    .sort((a,b)=>Number(state.assignments[b.id]==='me')-Number(state.assignments[a.id]==='me'));
  let index = 0;
  const groups = ownTasks.map(task => ({task,steps:task.steps.map((text,stepIndex) => ({
    index:index++,stepIndex,taskId:task.id,text,
    checked:work.checks.some(check => check.task_id === task.id && check.step_index === stepIndex)
  }))}));
  const total=groups.reduce((sum,group)=>sum+group.steps.length,0);
  return {groups,total,completed:groups.reduce((sum,group)=>sum+group.steps.filter(step=>step.checked).length,0)};
}
// 列出目前階段誰已繳交、誰還沒交（一個人負責多項時要全部交完才算）。
function submitStatus() {
  const group=members(),owners=new Map();
  const unclaimed=(state.teamTasks||[]).filter(task=>task.stage===state.currentStage&&!task.delivered_at&&!state.assignments[task.id]).length;
  (state.teamTasks||[]).filter(task=>task.stage===state.currentStage&&state.assignments[task.id]).forEach(task=>{
    const id=state.assignments[task.id];owners.set(id,(owners.get(id)??true)&&!!task.delivered_at);
  });
  const name=id=>id==='me'?'你':group.find(member=>member.id===id)?.name||'組員';
  const done=[...owners].filter(([,ok])=>ok).map(([id])=>name(id)),waiting=[...owners].filter(([,ok])=>!ok).map(([id])=>name(id));
  return {done,waiting,text:`已交 ${done.length} / ${owners.size} 人`+(unclaimed?`・還有 ${unclaimed} 項未認領`:waiting.length?`・還在等 ${waiting.join('、')}`:'・全組交齊')};
}
// 依任務順序列出當階段的負責人。
function stageOwners(stageId, group) {
  const owners = new Set(state.teamTasks.filter(t => t.stage === stageId).map(t => state.assignments[t.id]));
  return [...owners].map(id => group.find(m => m.id === id)?.name).filter(Boolean).join('、');
}
// 按相關角色與目前負擔逐個指派任務。
function suggest(){
  void runSetup(async()=>{
    const group=members(),assigned={},loads=Object.fromEntries(group.map(m=>[m.id,0]));
    state.teamTasks.forEach(t=>{const fit=group.filter(m=>m.roles.some(id=>t.fitRoles.includes(id)));const pool=(fit.length?fit:group).slice().sort((a,b)=>loads[a.id]-loads[b.id]||compareIds(a,b));assigned[t.id]=pool[0].id;loads[pool[0].id]+=t.effort;});
    for(const [id,owner] of Object.entries(assigned))await writeTask(id,{assignee_id:storeUserId(owner)});
    state.error='';
  });
}
// 關閉任務編輯並清除尚未儲存的輸入。
function resetTaskEditor() {
  taskDraft = null;
  taskErrors = {};
  restoringTasks = false;
}
// 顯示指定欄位的錯誤。
function taskFieldError(field) {
  return taskErrors[field]
    ? `<div class="error" role="alert">${checkRows([{ok:false,text:taskErrors[field]}])}</div>` : '';
}
// 顯示任務編輯欄位和操作按鈕。
function taskEditor() {
  const {name,stage,effort,fitRoles,steps} = taskDraft;
  return `<article class="card task-editor stack">
    <div><label>任務名稱<input type="text" data-draft-name value="${esc(name)}"></label>${taskFieldError('name')}</div>
    <div><label>所屬階段<select data-draft-stage>${stages.map(s => `<option value="${s.id}" ${s.id === stage ? 'selected' : ''}>${s.name}</option>`).join('')}</select></label>${taskFieldError('stage')}</div>
    <fieldset><legend>工作量</legend><div class="task-editor-options">
      ${[1,2,3].map(n => `<button class="btn-secondary ${n === effort ? 'selected' : ''}" data-action="task-effort-${n}" aria-pressed="${n === effort}">${n}</button>`).join('')}
    </div>${taskFieldError('effort')}</fieldset>
    <fieldset><legend>適合的角色</legend><div class="task-editor-options">
      ${roles.map(r => `<label class="tag task-role-check"><input type="checkbox" data-draft-role="${r.id}" ${fitRoles.includes(r.id) ? 'checked' : ''}> ${r.name}</label>`).join('')}
    </div>${taskFieldError('fitRoles')}</fieldset>
    <fieldset class="stack"><legend>待辦步驟</legend>
      ${steps.map((step,i) => `<div class="task-step-input"><input type="text" aria-label="步驟 ${i+1}" data-draft-step="${i}" value="${esc(step)}">
        <button class="btn-ghost" data-action="task-remove-step-${i}" aria-label="刪除步驟 ${i+1}">刪除</button></div>`).join('')}
      ${button('新增步驟','task-add-step','btn-secondary')}${taskFieldError('steps')}
    </fieldset>
    ${button('儲存','task-save')}
    <div class="task-editor-options">${button('取消','task-cancel','btn-secondary')}${button('刪除任務','task-delete','btn-ghost')}</div>
  </article>`;
}
// 顯示可認領的任務和編輯入口。
function taskCard(task,group) {
  if (taskDraft?.id === task.id) return taskEditor();
  const fits = group.filter(m => m.roles.some(id => task.fitRoles.includes(id)));
  return `<article class="card ${work.flashes.has(task.id)?'task-updated':''}" data-task-card="${esc(task.id)}"><div class="task-top">
    <h3>${esc(task.name)}${task.customized ? ' <span class="tag">已自訂</span>' : ''}</h3>
    <span class="effort" aria-label="工作量 ${task.effort}">${'●'.repeat(task.effort)}</span>
    ${button('編輯','task-edit-'+task.id,'btn-ghost')}
    </div><p class="muted">適合：${task.fitRoles.map(id => `<span class="tag role-chip">${rolePortrait(id,24,role(id).name.slice(-1))} ${role(id).name}</span>`).join('')} → ${fits.map(m => esc(m.name)).join('、') || '組內暫無符合角色'}</p>
    <p>負責人：${esc(group.find(member=>member.id===state.assignments[task.id])?.name || '未認領')}</p>
    <label>認領任務<select data-task="${task.id}"><option value="">未認領</option>${group.map(m => `<option value="${m.id}" ${state.assignments[task.id] === m.id ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}</select></label></article>`;
}
// 顯示各階段的任務、恢復確認和即時分工檢查。
function taskSetup(group) {
  return `<p>系統已依專題流程推薦以下任務。請全組一起檢查，改成適合你們專題的樣子，再依強項認領。</p>
    <div class="task-editor-options">${button(icon('bulb')+' 智慧建議','suggest','btn-secondary')}${button('恢復系統建議','task-restore','btn-ghost')}</div>
    ${restoringTasks ? `<div class="card"><p>會清除所有修改和認領，確定嗎？</p><div class="task-editor-options">${button('確定恢復','task-confirm-restore','btn-secondary')}${button('取消','task-cancel-restore','btn-ghost')}</div></div>` : ''}
    ${stages.map(stage => `<h2 class="section-gap">${stage.name}</h2>
      ${state.teamTasks.filter(t => t.stage === stage.id).map(t => taskCard(t,group)).join('')}
      ${taskDraft?.id === null && taskDraft.originStage === stage.id ? taskEditor() : ''}
      ${button('＋ 新增任務','task-new-'+stage.id,'btn-secondary')}`).join('')}
    <div class="card section-gap"><h2>分工檢查</h2>${checkRows(checkAssignments(state.teamTasks,state.assignments,group))}</div>
    ${state.error ? `<div class="error" role="alert">${checkRows([{ok:false,text:state.error}])}</div>` : ''}
    ${button('開始專案','project')}`;
}
// 驗證任務草稿並將合法資料存進本組清單。
async function commitTaskDraft() {
  const {id,stage,effort,fitRoles} = taskDraft;
  const name = taskDraft.name.trim();
  const steps = taskDraft.steps.map(step => step.trim());
  taskErrors = {};
  if (!name) taskErrors.name = '請填寫任務名稱';
  if (!stages.some(item => item.id === stage)) taskErrors.stage = '請選擇所屬階段';
  if (![1,2,3].includes(effort)) taskErrors.effort = '請選擇 1 到 3 的工作量';
  if (fitRoles.length < 1 || fitRoles.length > 3) taskErrors.fitRoles = '請選擇 1 到 3 個角色';
  if (steps.length < 1 || steps.length > 5) taskErrors.steps = '請保留 1 到 5 個待辦步驟';
  else if (steps.some(step => !step)) taskErrors.steps = '請填寫每個待辦步驟，或刪除空白步驟';
  if (Object.keys(taskErrors).length) return;

  const existing = state.teamTasks.find(task => task.id === id);
  const changes={name,stage,effort,fit_roles:[...fitRoles],steps:[...steps]};
  if (existing) {
    if(existing.stage!==stage||JSON.stringify(existing.steps)!==JSON.stringify(steps)){
      await deleteTaskChecks(id);changes.delivered_at=null;
    }
    await writeTask(id,changes);
  } else {
    let stamp=Date.now();
    for(let attempt=0;attempt<5;attempt++,stamp++){
      const taskId=work.groupId+'-custom-'+stamp;
      try{await Store.insert('tasks',{id:taskId,group_id:work.groupId,...changes,assignee_id:null,delivered_at:null});break;}
      catch(error){if(!await Store.get('tasks',taskId)||attempt===4)throw error;}
    }
  }
  state.error = '';
  resetTaskEditor();
}
// 套用任務編輯、刪除、恢復或編輯欄位的按鈕操作。
async function handleTaskAction(action) {
  if (state.step !== 'A' || !state.teamTasks) return;
  if (action.startsWith('task-edit-') || action.startsWith('task-new-')) {
    if (taskDraft) {
      toast('請先儲存或取消目前的任務');
      return;
    }
    if (action.startsWith('task-edit-')) {
      const original = state.teamTasks.find(task => task.id === action.slice(10));
      if (!original) return;
      taskDraft = {...original,fitRoles:[...original.fitRoles],steps:[...(original.steps || [])]};
    } else {
      const stage = action.slice(9);
      taskDraft = {id:null,originStage:stage,stage,name:'',effort:1,fitRoles:[],steps:['']};
    }
    renderTasks();
    document.querySelector('[data-draft-name]')?.focus();
    return;
  }
  if (action === 'task-restore') restoringTasks = true;
  else if (action === 'task-cancel-restore') restoringTasks = false;
  else if (action === 'task-confirm-restore' && restoringTasks) {
    const rows=await Store.list('tasks',{group_id:work.groupId});
    for(const task of rows){await deleteTaskChecks(task.id);await Store.remove('tasks',task.id);}
    await seedTaskTemplate(work.groupId);
    state.error = '';
    resetTaskEditor();
  } else if (taskDraft) {
    if (action === 'task-save') await commitTaskDraft();
    else if (action === 'task-cancel') resetTaskEditor();
    else if (action === 'task-delete') {
      if (taskDraft.id !== null) {
        await deleteTaskChecks(taskDraft.id);
        await Store.remove('tasks',taskDraft.id);
        state.error = '';
        save();
      }
      resetTaskEditor();
    } else if (action === 'task-add-step') {
      if (taskDraft.steps.length < 5) {
        taskDraft.steps.push('');
        delete taskErrors.steps;
      } else taskErrors.steps = '最多只能新增 5 個待辦步驟';
    } else if (action.startsWith('task-remove-step-')) {
      taskDraft.steps.splice(Number(action.slice(17)),1);
      delete taskErrors.steps;
    } else if (action.startsWith('task-effort-')) taskDraft.effort = Number(action.slice(12));
  }
  renderTasks();
}
// 同步表單內容到草稿，保留輸入中的文字和焦點。
document.addEventListener('input',function(event) {
  if (!taskDraft) return;
  const {dataset,value,checked} = event.target;
  if (dataset.draftName !== undefined) taskDraft.name = value;
  if (dataset.draftStage !== undefined) taskDraft.stage = value;
  if (dataset.draftStep !== undefined) taskDraft.steps[Number(dataset.draftStep)] = value;
  if (dataset.draftRole !== undefined) {
    taskDraft.fitRoles = taskDraft.fitRoles.filter(id => id !== dataset.draftRole);
    if (checked) taskDraft.fitRoles.push(dataset.draftRole);
  }
});
let street, icebreaker;
// 離開分工或切換帳號時，清理尚未完成的破冰零件。
function stopIcebreaker(){
  const previous=icebreaker;
  icebreaker=null;
  previous?.close?.();
}
// 第一次打開聊天時先玩選配的破冰遊戲，完成紀錄交給 Game 保存，玩完換成一般聊天頁。
function showIcebreaker(el,group){
  if(window.Game.get().icebreakerDone || typeof window.mountIcebreaker!=='function')return false;
  if(icebreaker)return true;
  const session={userId:flow.user.id,groupId:flow.member.group_id,close:null};
  icebreaker=session;
  el.innerHTML='<div class="pixel-panel" data-icebreaker></div>';
  try{
    const close=window.mountIcebreaker(el.querySelector('[data-icebreaker]'),group,()=>{
      if(icebreaker!==session || flow.user?.id!==session.userId || flow.member?.group_id!==session.groupId)return;
      window.Game.get().icebreakerDone=true;
      window.Game.save();
      stopIcebreaker();
      render();
    });
    if(typeof close==='function'){
      if(icebreaker===session)session.close=close;
      else close();
    }
  }catch(error){
    stopIcebreaker();
    el.textContent='破冰遊戲暫時無法開啟，重新打開聊天後再試';
    toast(error.message);
  }
  return true;
}
// 購物扣款由 Game 處理；已購配件可重新套用，寫入失敗時可重試。
async function equipMascot(itemId){
  const item=window.MASCOT.accessories.find(item=>item.id===itemId);
  if(!item)throw new Error('找不到這個配件');
  const groupId=work.groupId,userId=flow.user.id;
  if(item.price && !await window.Game.buy(item.id) && !window.Game.get().owned.includes(item.id)){
    toast('還差 '+Math.max(0,item.price-window.Game.get().coins)+' 金幣');return false;
  }
  if(work.groupId!==groupId || flow.user?.id!==userId)return false;
  if(!await Store.update('groups',groupId,{mascot_accessory:item.id}))throw new Error('配件尚未套用，請再試一次');
  return true;
}
// 保存待辦到小組資料表。
async function setStreetCheck(index,checked) {
  const step=stageGuide().groups.flatMap(group=>group.steps).find(item=>item.index===index);
  if(!step)return false;
  const task=work.rows.find(row=>row.id===step.taskId);
  if(!task||task.delivered_at)throw new Error('已交付的任務不能修改待辦');
  if(task.assignee_id!==flow.user.id&&!task.assignee_id?.startsWith('fake-'))throw new Error('只有這項任務的負責人能勾待辦');
  const id=step.taskId+'-'+step.stepIndex;
  if(checked){
    try{await Store.insert('todo_checks',{id,task_id:step.taskId,step_index:step.stepIndex,checked_by:flow.user.id,checked_at:new Date().toISOString()});}
    catch(error){if(!await Store.get('todo_checks',id))throw error;}
  }else await Store.remove('todo_checks',id);
  if(checked&&task.assignee_id?.startsWith('fake-'))await deliverFakeTask(task);
  await refreshWork();return true;
}
// 讀取這位使用者有沒有選簡潔模式，預設是小鎮。
function simpleMode(){
  try{return !!flow.user&&localStorage.getItem('ga_view_'+flow.user.id)==='simple';}catch{return false;}
}
// 記住這位使用者選的顯示方式。
function setSimpleMode(on){
  try{localStorage.setItem('ga_view_'+flow.user.id,on?'simple':'town');}catch{}
}
// 在標題下方放小鎮和簡潔模式的切換鈕，只在分工頁顯示。
function renderViewSwitch(show){
  let bar=document.querySelector('#view-switch');
  if(!show){if(bar)bar.hidden=true;return;}
  if(!bar){
    bar=document.createElement('div');bar.id='view-switch';bar.className='view-switch';
    bar.setAttribute('role','group');bar.setAttribute('aria-label','分工頁顯示方式');
    (document.querySelector('#hint')||document.querySelector('#title')).after(bar);
  }
  const simple=simpleMode();
  bar.hidden=false;
  bar.innerHTML=[['town','小鎮模式'],['simple','簡潔模式']].map(([id,label])=>`<button type="button" data-action="view-${id}" aria-pressed="${(id==='simple')===simple}">${label}</button>`).join('');
}
let simplePreparing=false;
// 簡潔模式：不用小鎮，直接用清單看組員、任務、待辦和交付。
function simpleTasks(){
  const group=members(),ownerName=id=>group.find(m=>m.id===id)?.name||'未認領';
  const people=`<article class="card simple-card"><h2>組員與角色</h2>${group.map(m=>`<div class="member">${rolePortrait(m.roles[0],40,m.name.slice(-1),m.id==='me'?'avatar me':'avatar')}<div><strong>${esc(m.name)}${m.id==='me'?'（你）':''}</strong><div>${tags(m.roles)}</div></div></div>`).join('')}</article>`;
  const chat=`<article class="card simple-card"><h2>組員聊天</h2><p>討論和交接可以在聊天頁進行。</p>${button('打開聊天','go-chat','btn-secondary')}</article>`;
  if(state.step==='A'){
    if(!state.teamTasks.length&&!simplePreparing){simplePreparing=true;void runWork(ensureTasks).finally(()=>{simplePreparing=false;});}
    const body=work.seeding||!state.teamTasks.length?'<p role="status">正在建立任務…</p>':taskSetup(group);
    return `<div class="simple-view"><article class="card simple-card"><h2>認領任務</h2>${body}</article>${people}${chat}</div>`;
  }
  const stageIndex=stages.findIndex(s=>s.id===state.currentStage);
  let current;
  if(state.currentStage===null){
    current=`<article class="card simple-card"><h2>專案完成了</h2><p>所有階段都已交付，辛苦了。</p></article>`;
  }else{
    const {groups,total,completed}=stageGuide(),{goal,deliverable,meeting}=window.STAGE_GUIDES[state.currentStage];
    const canDeliver=groups.some(({task})=>!task.delivered_at&&state.assignments[task.id]==='me');
    current=`<article class="card simple-card"><small>目前階段 ${stageIndex+1} / ${stages.length}</small><h2>${esc(stages[stageIndex].name)}</h2>
      <dl class="simple-facts"><dt>目標</dt><dd>${esc(goal)}</dd><dt>要交接的成果</dt><dd>${esc(deliverable)}</dd><dt>待辦進度</dt><dd>${completed} / ${total}</dd><dt>繳交狀況</dt><dd>${esc(submitStatus().text)}</dd></dl>
      ${groups.map(({task,steps})=>{const owner=state.assignments[task.id],canCheck=owner==='me'||String(owner).startsWith('fake-');return `<section class="simple-task"><h3>${esc(task.name)}</h3><p class="muted">負責人：${esc(ownerName(owner))}${task.delivered_at?'・已交付':!owner||canCheck?'':'・只有負責人能勾'}</p>${!owner&&!task.delivered_at?button('認領這項任務','claim-'+esc(task.id),'btn-secondary'):''}${steps.map(step=>`<label class="todo"><input type="checkbox" data-simple-check="${step.index}" ${step.checked?'checked':''} ${task.delivered_at||!canCheck?'disabled':''}><span>${esc(step.text)}</span></label>`).join('')}</section>`;}).join('')}
      ${canDeliver?button('繳交我的任務','simple-deliver'):'<p class="muted">這階段沒有等你繳交的任務。</p>'}
      <h3 class="section-gap">建議的短會</h3><p>${esc(meeting)}</p>${button(state.meetingDone?'已開會 ✓':'已開完會','simple-meeting','btn-secondary')}</article>`;
  }
  const progress=`<article class="card simple-card"><h2>專案進度</h2><ol class="simple-stages">${stages.map((s,i)=>{const status=state.currentStage===null||i<stageIndex?'已完成':i===stageIndex?'進行中':'未開始';return `<li class="${i===stageIndex?'current':''}"><strong>${esc(s.name)}</strong><span>${esc(stageOwners(s.id,group)||'未認領')} <span class="simple-badge ${status==='進行中'?'is-active':status==='已完成'?'is-done':''}">${status}</span></span></li>`;}).join('')}</ol></article>`;
  const all=`<article class="card simple-card"><h2>全組分工</h2><table class="simple-table"><thead><tr><th>任務</th><th>負責人</th><th>狀態</th></tr></thead><tbody>${state.teamTasks.map(t=>`<tr class="${state.assignments[t.id]==='me'?'mine':''}"><td>${esc(t.name)}</td><td>${esc(ownerName(state.assignments[t.id]))}</td><td>${t.delivered_at?'已完成':t.stage===state.currentStage?'進行中':'未開始'}</td></tr>`).join('')}</tbody></table></article>`;
  return `<div class="simple-view">${current}${progress}${all}${people}${chat}</div>`;
}
// 只調整街道外框，讓原有的 ResizeObserver 自行更新地圖大小。
function addStreetSizeToggle(container) {
  const frame = container.querySelector('.street-frame');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'street-size';
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path/></svg>';
  // 放大狀態只存在這次掛載的分頁，離開街道後自動還原。
  function setExpanded(expanded) {
    const label = expanded ? '還原街道畫面' : '放大街道畫面';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.classList.toggle('expanded', expanded);
    button.querySelector('path').setAttribute('d', expanded
      ? 'M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5'
      : 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5');
  }
  setExpanded(false);
  button.addEventListener('click', () => {
    setExpanded(!button.classList.contains('expanded'));
    frame.querySelector('.street-world').focus({preventScroll:true});
  });
  frame.addEventListener('keydown', event => {
    if (event.key === 'Escape' && container.querySelector('.street-overlay').hidden &&
        frame.querySelector('.street-message').hidden) setExpanded(false);
  });
  frame.querySelector('.street-toolbar').append(button);
}
// 小鎮右上角的進度提醒：全組進度、你的待辦和下一步，也提醒可以改用簡潔模式。
function renderStreetProgress(){
  const chapter=document.querySelector('#tasks .hud-chapter');
  if(!chapter)return;
  let box=chapter.querySelector('.street-progress');
  if(!box){box=document.createElement('div');box.className='street-progress';chapter.append(box);}
  let saved=null;try{saved=sessionStorage.getItem('ga_progress');}catch{}
  const open=saved==='open';
  const {lines,short}=streetProgressLines();
  box.classList.toggle('closed',!open);
  if(!open){box.innerHTML=`<button type="button" data-action="progress-open" aria-label="打開進度提醒">進度・${esc(short)}</button>`;return;}
  box.innerHTML=`<div class="street-progress-head"><strong>進度提醒</strong><button type="button" data-action="progress-close" aria-label="收起進度提醒">×</button></div>
    ${lines.map(([label,text])=>`<p><span>${label}</span>${esc(text)}</p>`).join('')}
    <button type="button" class="street-progress-switch" data-action="view-simple">改用清單看：簡潔模式</button>`;
}
// 依目前階段算出進度提醒的文字。
function streetProgressLines(){
  if(state.step==='A'){
    const tasks=state.teamTasks||[],claimed=tasks.filter(t=>state.assignments[t.id]).length;
    if(!tasks.length)return {short:'還沒分工',lines:[['全組','還沒開始分工'],['下一步','到任務告示牌開始認領任務']]};
    return {short:`認領 ${claimed}/${tasks.length}`,lines:[['全組',`已認領 ${claimed} / ${tasks.length} 個任務`],['下一步','到任務告示牌認領任務，全組好了按「開始專案」']]};
  }
  if(state.currentStage===null)return {short:'完成',lines:[['全組','專案完成了'],['下一步','可以去遊戲機或換裝屋逛逛']]};
  const index=stages.findIndex(s=>s.id===state.currentStage),{groups,total,completed}=stageGuide();
  const lines=[['全組',`這章待辦完成 ${completed} / ${total}`],['繳交',submitStatus().text]];
  const mine=groups.filter(g=>state.assignments[g.task.id]==='me');
  if(!mine.length){
    const later=stages.slice(index+1).find(s=>state.teamTasks.some(t=>t.stage===s.id&&state.assignments[t.id]==='me'));
    lines.push(['你的任務','這章沒有'],['下一步',later?`等組員交付，「${later.name}」那章再換你`:'等組員交付，可以先去遊戲機或換裝屋']);
    return {short:`${completed}/${total}`,lines};
  }
  const steps=mine.flatMap(g=>g.steps),done=steps.filter(s=>s.checked).length;
  lines.push(['你的任務',`${mine.map(g=>g.task.name).join('、')}・待辦 ${done} / ${steps.length}`]);
  if(mine.every(g=>g.task.delivered_at))lines.push(['下一步','你已交付，等組員交付這章其他任務']);
  else if(done<steps.length)lines.push(['下一步',`到任務告示牌勾完剩下 ${steps.length-done} 個待辦`]);
  else lines.push(['下一步','走到繳交處交付這章的任務']);
  return {short:`你 ${done}/${steps.length}`,lines};
}
// 啟動街道或更新其任務編輯面板。
function renderTasks(){
  const el=document.querySelector('#tasks'),group=members();
  if(activeTab!=='tasks'||!group.length){
    if(street){street.unmount();street=null;}
    stopWork();
    renderViewSwitch(false);
    if(activeTab==='tasks')el.innerHTML=empty('分組完成後，就能開始分工','去分組','group','list');
    return;
  }
  if(work.groupId!==flow.member.group_id){
    el.innerHTML='<div class="card" role="status">正在讀取小組進度…</div>';
    void watchWork(flow.member.group_id).catch(showFlowError);return;
  }
  if(!work.ready)return;
  renderViewSwitch(true);
  if(simpleMode()){
    if(street){street.unmount();street=null;}
    document.querySelector('#title').textContent='專案分工';
    const scroll=window.scrollY;el.innerHTML=simpleTasks();paintPortraits();window.scrollTo(0,scroll);
    return;
  }
  if(!street){
    const look = window.Game.get().streetLooks?.[flow.member.id];
    street=window.mountStreet(el,{
      playerLook:look === 'IMP' ? window.memberAvatar('role-IMP') : null,
      state:()=>({stage:state.currentStage,step:state.step,meetingDone:state.meetingDone,members:members(),
        role:role(state.result.myRoles[0]).name,tasks:state.teamTasks,assignments:state.assignments,mascot:work.group.mascot_form,mascotAccessory:work.group.mascot_accessory}),
      setup:()=>work.seeding?'<p role="status">正在建立任務…</p>':taskSetup(members()),
      prepare:()=>runWork(ensureTasks),guide:stageGuide,
      meeting:()=>{state.meetingDone=true;save();},
      assignments:()=>state.teamTasks.map(task=>({name:task.name,
        owner:members().find(member=>member.id===state.assignments[task.id])?.name,
        mine:state.assignments[task.id]==='me',status:task.delivered_at?'已完成':task.stage===state.currentStage?'進行中':'未開始'})),
      check:(index,checked)=>runWork(()=>setStreetCheck(index,checked)),
      buyMascot:id=>runWork(()=>equipMascot(id)),
      deliver:()=>runWork(deliverTasks),paint:paintPortraits,toast,esc
    });
    addStreetSizeToggle(el);
  }else street.refresh();
  renderStreetProgress();
}
// ===== 小組分工資料同步 =====
const work={groupId:null,group:null,rows:[],checks:[],ready:false,seeding:false,generation:0,
  subscriptions:[],flashes:new Map(),localWrites:new Map()};
let workQueue=Promise.resolve(),workOperations=Promise.resolve(),workRefreshTimer,flashTimer;
// 「發想」開始前後共用同一章。只在讀寫小組狀態時區分，任務、交接與獎勵鍵仍用 plan。
const activePlan = 'plan_active';
// 將共用的專案狀態換回既有章節 ID。
function taskStage(status){
  return status===activePlan ? 'plan' : status;
}
// 本人畫面仍用 me，資料表一律寫真實帳號或假同學的 user_id。
function storeUserId(id){return id==='me'?flow.user.id:id || null;}
// 離開街道時取消訂閱，正在建立的訂閱回來後也會立即取消。
function stopWork(){
  if(!work.groupId)return;
  work.generation++;work.subscriptions.forEach(cancel=>cancel());work.subscriptions=[];
  work.groupId=null;work.group=null;work.ready=false;work.seeding=false;work.rows=[];work.checks=[];
  work.flashes.clear();work.localWrites.clear();clearTimeout(workRefreshTimer);clearTimeout(flashTimer);
}
// 記錄自己的更新，讓遠端提示只閃在其他人的畫面。
async function writeTask(id,changes){
  work.localWrites.set(id,changes);
  const row=await Store.update('tasks',id,changes);
  if(!row)throw new Error('任務已被移除，重新讀取後再試');
  return row;
}
// 刪除指定任務的所有待辦，兼容 local 模式沒有外鍵連動刪除。
async function deleteTaskChecks(taskId){
  for(const check of await Store.list('todo_checks',{task_id:taskId}))await Store.remove('todo_checks',check.id);
}
// 固定識別碼讓同組同時初始化時只會留下同一套範本。
async function seedTaskTemplate(groupId){
  for(const task of window.TASK_TEMPLATE){
    const row={id:groupId+'-'+task.id,group_id:groupId,name:task.name,stage:task.stage,
      fit_roles:[...task.fitRoles],effort:task.effort,steps:[...task.steps],assignee_id:null,delivered_at:null};
    try{await Store.insert('tasks',row);}catch(error){if(!await Store.get('tasks',row.id))throw error;}
  }
}
// 只在打開任務看板且資料表為空時建立初始任務。
async function ensureTasks(){
  const groupId=work.groupId;
  if((await Store.list('tasks',{group_id:groupId})).length)return;
  work.seeding=true;
  try{await seedTaskTemplate(groupId);}finally{work.seeding=false;}
}
// 讀回任務、勾選、階段與吉祥物，共用資料不依賴個人存檔。
function refreshWork(){
  const generation=work.generation,groupId=work.groupId;
  workQueue=workQueue.catch(()=>{}).then(async()=>{
    if(!groupId||generation!==work.generation)return;
    const [group,rows,checks]=await Promise.all([Store.get('groups',groupId),Store.list('tasks',{group_id:groupId}),Store.list('todo_checks')]);
    if(generation!==work.generation)return;
    if(!group)throw new Error('找不到小組進度');
    const previous=taskStage(work.group?.current_stage),ids=new Set(rows.map(row=>row.id));
    work.group=group;work.rows=rows;work.checks=checks.filter(check=>ids.has(check.task_id));
    state.teamTasks=rows.slice().sort((a,b)=>a.id.localeCompare(b.id)).map(row=>({
      id:row.id,name:row.name,stage:row.stage,fitRoles:row.fit_roles,effort:row.effort,steps:row.steps,delivered_at:row.delivered_at,
      customized:!window.TASK_TEMPLATE.some(task=>row.id===groupId+'-'+task.id&&task.name===row.name&&task.stage===row.stage&&task.effort===row.effort&&JSON.stringify(task.steps)===JSON.stringify(row.steps)&&JSON.stringify(task.fitRoles)===JSON.stringify(row.fit_roles))}));
    state.assignments=Object.fromEntries(rows.map(row=>[row.id,row.assignee_id===flow.user.id?'me':row.assignee_id || '']));
    const stage=taskStage(group.current_stage);
    state.currentStage=stage==='completed'?null:stage;
    // 舊版進行中的小組只有勾選或交付紀錄，繼續沿用其進度。
    if(group.current_stage!=='plan'||work.checks.length||rows.some(row=>row.delivered_at)){
      if(state.step==='A'){
        resetTaskEditor();
        state.error='';
        if(activeTab==='tasks')window.scrollTo(0,0);
      }
      state.step='B';
    }
    if(taskDraft?.id&&!ids.has(taskDraft.id)){resetTaskEditor();toast('這個任務已被組員刪除');}
    work.ready=true;
    if(street&&previous&&previous!==stage)street.playHandoff(previous,stage);
    if(activeTab==='tasks'){
      renderTasks();
      showHint(pageHint('tasks'));
    }
  });
  return workQueue;
}
// 重新讀取前合併短時間內的多個變更，刪除事件只有 id 時也能處理。
function scheduleWorkRefresh(){
  clearTimeout(workRefreshTimer);
  workRefreshTimer=setTimeout(()=>{void refreshWork().catch(showFlowError);},0);
}
// 訂閱自己小組的任務、階段，以及收到後再比對的待辦。
async function watchWork(groupId){
  stopWork();work.groupId=groupId;work.ready=false;
  const generation=work.generation;
  try{
    for(const [table,filter] of [['tasks',{}],['groups',{id:groupId}],['todo_checks',{}]]){
      const cancel=await Store.subscribe(table,filter,event=>{
        if(generation!==work.generation)return;
        if(table==='todo_checks'&&!work.rows.some(row=>row.id===event.row.task_id)&&!work.checks.some(row=>row.id===event.row.id)&&!event.row.id?.startsWith(groupId+'-'))return;
        if(table==='tasks'){
          if(event.row.group_id!==groupId&&!work.rows.some(row=>row.id===event.row.id)&&!event.row.id?.startsWith(groupId+'-'))return;
          const own=work.localWrites.get(event.row.id);
          const local=own&&Object.entries(own).every(([key,value])=>JSON.stringify(event.row[key])===JSON.stringify(value));
          if(local)work.localWrites.delete(event.row.id);
          else if(event.type==='update'){
            work.flashes.set(event.row.id,Date.now()+1400);
            clearTimeout(flashTimer);flashTimer=setTimeout(()=>{work.flashes.clear();document.querySelectorAll('.task-updated').forEach(el=>el.classList.remove('task-updated'));},1400);
          }
        }
        scheduleWorkRefresh();
      });
      if(generation!==work.generation){cancel();return;}
      work.subscriptions.push(cancel);
    }
    await refreshWork();
  }catch(error){if(generation===work.generation)stopWork();throw error;}
}
// 排隊寫入並讀回共用狀態，錯誤以 Toast 回報。
function runWork(action){
  const generation=work.generation;
  const operation=workOperations.catch(()=>{}).then(async()=>{
    if(!work.groupId||generation!==work.generation)return false;
    const result=await action();await refreshWork();return result!==false;
  });
  workOperations=operation;
  return operation.catch(error=>{toast(error.message);return false;});
}
// 認領、編輯和開始共用寫入佇列。即時通知延遲時，送出前仍會先查核小組狀態。
function runSetup(action){
  const generation=work.generation;
  return runWork(async()=>{
    await refreshWork();
    if(generation!==work.generation)return false;
    if(state.step!=='A'){
      toast('專案已開始，已更新小組進度');
      return false;
    }
    return action();
  });
}
// 全組只開始一次，第一個待辦勾選前也能從其他裝置恢復。
async function startProject(){
  const issues=taskSetupIssues(state.teamTasks);
  const group=members();
  const missing=state.teamTasks.filter(task=>!group.some(m=>m.id===state.assignments[task.id])).length;
  if(missing)issues.push(`還有 ${missing} 個任務沒人認領`);
  if(taskDraft)issues.push('請先儲存或取消目前的任務');
  state.error=issues.join('、');
  if(issues.length)return false;
  if(!await Store.updateIf('groups',work.groupId,{current_stage:'plan'},{current_stage:activePlan})){
    toast('小組進度已變更，正在更新');
    return false;
  }
}
// 補救舊專案的無主任務，只允許當前階段尚未交付的空缺由一位組員補領。
async function claimMissingTask(id){
  const task=work.rows.find(row=>row.id===id);
  if(state.step!=='B'||!task||task.stage!==state.currentStage||task.assignee_id||task.delivered_at)return false;
  const expected={group_id:work.groupId,stage:task.stage,assignee_id:null,delivered_at:null};
  if(!await Store.updateIf('tasks',id,expected,{assignee_id:flow.user.id})){
    toast('任務已變更，正在更新分工');
    return false;
  }
}
// 每個人只繳交自己勾完全部步驟的任務；全組都交了才進下一階段。
async function deliverTasks(){
  const groupId=work.groupId,user={...flow.user};
  toast('正在繳交…');
  const [group,tasks,checks]=await Promise.all([Store.get('groups',groupId),Store.list('tasks',{group_id:groupId}),Store.list('todo_checks')]);
  const current=tasks.filter(task=>task.stage===taskStage(group.current_stage));
  const candidates=current.filter(task=>!task.delivered_at&&task.assignee_id===user.id);
  if(!candidates.length){toast('這階段沒有等你繳交的任務・'+submitStatus().text,3500);return false;}
  const completed=candidates.filter(task=>task.steps.every((_,index)=>checks.some(check=>check.task_id===task.id&&check.step_index===index)));
  if(!completed.length)throw new Error('還有待辦沒完成，完成任務的所有步驟後才能繳交');
  let coins=0;
  for(const task of completed){
    if(await Store.updateIf('tasks',task.id,{delivered_at:null},{delivered_at:new Date().toISOString()}))coins+=await window.Game.reward('taskDelivered',groupId+':'+task.id,true).catch(error=>{showFlowError(error);return 0;})||0;
  }
  const advanced=await advanceStage(groupId,group,user);
  await refreshWork();
  const {waiting}=submitStatus();
  toast('已繳交'+(coins?`，+${coins} 金幣`:'')+'！'+(advanced==='completed'?'全組已完成專案！':advanced?'全組都交了，進入下一階段':waiting.length?`還在等 ${waiting.join('、')} 繳交`:''),4000);
}
// 假同學勾完自己任務的全部待辦，就像真人一樣自己繳交。
async function deliverFakeTask(task){
  const groupId=work.groupId,user={...flow.user};
  const checks=await Store.list('todo_checks',{task_id:task.id});
  if(!task.steps.every((_,index)=>checks.some(check=>check.step_index===index)))return;
  if(!await Store.updateIf('tasks',task.id,{delivered_at:null},{delivered_at:new Date().toISOString()}))return;
  const name=members().find(member=>member.id===task.assignee_id)?.name||'組員';
  const advanced=await advanceStage(groupId,await Store.get('groups',groupId),user);
  toast(`${name} 勾完待辦，已繳交「${task.name}」`+(advanced==='completed'?'！全組已完成專案！':advanced?'！全組都交了，進入下一階段':''),3500);
}
// 目前階段的任務全部繳交後才換下一階段，並通知下一棒。
async function advanceStage(groupId,group,user){
  const updated=await Store.list('tasks',{group_id:groupId});
  const stage=taskStage(group.current_stage);
  const current=updated.filter(task=>task.stage===stage);
  if(current.length&&current.every(task=>task.delivered_at)){
    const index=stages.findIndex(item=>item.id===stage),next=stages[index+1];
    const nextId=next?.id || 'completed',form=window.MASCOT.forms[Math.min(index+1,stages.length-1)].id;
    if(await Store.updateIf('groups',groupId,{current_stage:group.current_stage},{current_stage:nextId,mascot_form:form})){
      await window.Game.reward('stageHandoff',groupId+':'+stage,true).catch(showFlowError);
      const recipients=new Set(updated.filter(task=>task.stage===nextId&&task.assignee_id&&!task.assignee_id.startsWith('fake-')).map(task=>task.assignee_id));
      for(const recipient of recipients)await Store.insert('notifications',{id:'handoff:'+groupId+':'+stage+':'+recipient,user_id:recipient,type:'handoff',text:user.display_name+' 把接力棒交給你了！現在是'+next.name+'階段',read:false});
      return nextId;
    }
  }
  return false;
}
let closeAvatarEditor;
let activeTab;
// 在換裝屋和街道間切換，離開時停止預覽。
function renderAvatar(tab) {
  const editor = document.querySelector('#avatar');
  editor.hidden = tab !== 'avatar';
  if (editor.hidden && closeAvatarEditor) {
    closeAvatarEditor();
    closeAvatarEditor = null;
  } else if (!editor.hidden && !closeAvatarEditor) {
    const memberId = flow.member.id;
    const currentLook = window.Game.get().streetLooks?.[memberId];
    closeAvatarEditor = window.mountAvatarEditor(editor, choice => {
      // 穿搭儲存成功後，才在此帳號的本機遊戲資料記住班級成員的街道外觀。
      if ((choice === 'IMP' || choice === '') && choice !== (currentLook || '')) {
        const game = window.Game.get();
        game.streetLooks ??= {};
        if (choice) game.streetLooks[memberId] = choice;
        else delete game.streetLooks[memberId];
        window.Game.save();
      }
      navigate('tasks');
    }, undefined, currentLook);
  }
}
let closeChat;
// 只在聊天分頁掛載聊天室，離開時停止動畫。
function renderChat(tab) {
  const el = document.querySelector('#chat');
  publishChatPresence(tab);
  if (tab !== 'chat') {
    stopIcebreaker();
    if (closeChat) closeChat();
    closeChat = null;
    return;
  }
  const group = members();
  if (!group.length) {
    el.innerHTML = empty('分組完成後，就能跟組員聊天','去分組','group','people');
  } else if (!closeChat && !showIcebreaker(el,group)) {
    el.dataset.groupNumber = state.groups.indexOf(group)+1;
    const groupId = flow.member.group_id, user = {...flow.user};
    const chatMembers = flow.roster.filter(member => member.group_id === groupId).map(member => ({
      id:member.user_id, name:memberName(member), roles:member.roles,
      avatarId:member.user_id === user.id ? 'me' : member.user_id
    }));
    closeChat = window.mountChat(el,chatMembers,{groupId,user,
      onMessage:row => notifyChatMessage(row,user), onError:error => toast(error.message)});
    if (typeof window.mountIcebreaker === 'function') el.querySelector('.chat-head')?.insertAdjacentHTML('beforeend','<button type="button" class="btn-secondary icebreaker-replay" data-action="icebreaker-replay">再玩一次破冰</button>');
    void markChatRead().catch(showFlowError);
  }
}
// ===== 聊天通知與暫時分頁狀態 =====
const presenceKey = 'ga_chat_presence_'+crypto.randomUUID();
const presenceRequests = new Map();
let presenceChannel;
try { if (window.BroadcastChannel) presenceChannel = new BroadcastChannel('ga_chat_presence'); } catch (_) {}
let notificationOwner = null, notificationCancel, notificationGeneration = 0;
let notificationRows = [], notificationsOpen = false, notificationRevision = 0;
let notificationQueue = Promise.resolve();
// 取得當下分頁狀態，詢問回覆直接讀畫面而不使用快取。
function chatPresenceState(tab = activeTab) {
  return {tab_id:presenceKey,user_id:flow.user?.id || null,group_id:flow.member?.group_id || null,
    chat:tab === 'chat',updated_at:Date.now()};
}
// 本機暫存只記錄分頁狀態，不存訊息或通知；往後可改為後端 presence。
function publishChatPresence(tab = activeTab) {
  try {
    if (!flow.user || !flow.member?.group_id) { localStorage.removeItem(presenceKey); return; }
    localStorage.setItem(presenceKey,JSON.stringify(chatPresenceState(tab)));
  } catch (_) {}
}
// 任一有效分頁正在看同組聊天，就不另外通知這位使用者。
function isReadingChat(userId,groupId,snapshots) {
  return snapshots.some(state => state.user_id === userId && state.group_id === groupId && state.chat && Date.now()-state.updated_at < 20000);
}
// 通知前詢問其他分頁，避免剛離開聊天時仍讀到舊狀態。
async function collectChatPresence() {
  const requestId = crypto.randomUUID(), responses = new Map();
  presenceRequests.set(requestId,responses);
  try {
    try { presenceChannel?.postMessage({type:'query',requestId}); } catch (_) {}
    try { localStorage.setItem('ga_chat_query',requestId); } catch (_) {}
    await new Promise(resolve => setTimeout(resolve,100));
    const snapshots = new Map();
    try {
      for (const key of Object.keys(localStorage).filter(key => key.startsWith('ga_chat_presence_'))) {
        try { const state = JSON.parse(localStorage.getItem(key)); if (state) snapshots.set(key,state); } catch (_) {}
      }
    } catch (_) {}
    // 直接回覆優先於儲存區快取，包括已登出或已離開的分頁。
    for (const [key,state] of responses) snapshots.set(key,state);
    return [...snapshots.values()];
  } finally { presenceRequests.delete(requestId); }
}
// 接收分頁狀態詢問與回覆；不傳送訊息內容。
if (presenceChannel) presenceChannel.onmessage = function(event) {
  const data = event.data;
  try {
    if (data?.type === 'query') presenceChannel.postMessage({type:'state',requestId:data.requestId,state:chatPresenceState()});
    else if (data?.type === 'state' && data.state?.tab_id) presenceRequests.get(data.requestId)?.set(data.state.tab_id,data.state);
  } catch (_) {}
};
// 沒有 BroadcastChannel 時，收到詢問便刷新 storage 備案。
window.addEventListener('storage',function(event) {
  if (event.storageArea === localStorage && event.key === 'ga_chat_query') publishChatPresence();
});
// 發話者替同組其他未在聊天的真人組員寫一筆通知。
async function notifyChatMessage(message,sender) {
  const roster = await Store.list('class_members',{group_id:message.group_id});
  const snapshots = await collectChatPresence();
  for (const member of roster) {
    if (member.user_id === sender.id || member.user_id.startsWith('fake-') || isReadingChat(member.user_id,message.group_id,snapshots)) continue;
    const id = `chat:${message.id}:${member.user_id}`;
    try {
      await Store.insert('notifications',{id,user_id:member.user_id,type:'chat',
        text:sender.display_name+'：'+Array.from(message.text).slice(0,20).join(''),read:false});
    } catch (error) {
      if (!await Store.get('notifications',id)) throw error;
    }
  }
}
// 只重繪鈴鐺和清單，避免影響聊天室的輸入焦點。
function renderBell() {
  const unread = notificationRows.filter(row => !row.read).length;
  const bell = document.querySelector('#notification-bell'), badge = document.querySelector('#notification-count');
  bell.setAttribute('aria-label',unread ? `通知，${unread} 則未讀` : '通知');
  bell.setAttribute('aria-expanded',String(notificationsOpen));
  badge.hidden = unread === 0;
  badge.textContent = String(unread);
  document.querySelector('#notifications-panel').hidden = !flow.user || !notificationsOpen;
  document.querySelector('#notifications-list').innerHTML = notificationRows.length
    ? notificationRows.map(row => `<button type="button" class="notification-item ${row.read ? '' : 'notification-unread'}" data-notification-id="${esc(row.id)}"><span>${esc(row.text)}</span><time datetime="${esc(row.created_at)}">${esc(new Date(row.created_at).toLocaleString('zh-TW'))}</time></button>`).join('')
    : '<p>目前沒有通知</p>';
}
// 打開聊天時將自己的所有聊天通知標為已讀。
async function markChatRead() {
  const owner = flow.user?.id;
  if (!owner || activeTab !== 'chat' || !flow.member?.group_id) return;
  const unread = await Store.list('notifications',{user_id:owner,type:'chat',read:false});
  for (const row of unread) {
    if (flow.user?.id !== owner || activeTab !== 'chat') return;
    await Store.update('notifications',row.id,{read:true});
  }
}
// 排隊讀取自己的通知，收到時若已在聊天則立即標為已讀。
function refreshNotifications() {
  const generation = notificationGeneration, owner = notificationOwner;
  notificationQueue = notificationQueue.then(async () => {
    if (!owner || generation !== notificationGeneration) return;
    const revision = notificationRevision;
    const rows = await Store.list('notifications',{user_id:owner});
    if (generation !== notificationGeneration) return;
    if (revision !== notificationRevision) return;
    notificationRows = rows.sort((a,b) => b.created_at.localeCompare(a.created_at) || b.id.localeCompare(a.id));
    renderBell();
    await markChatRead();
  }).catch(showFlowError);
  return notificationQueue;
}
// 直接套用訂閱事件，背景分頁也不必等待計時器才更新未讀數。
function receiveNotification(event) {
  if (event.row.user_id !== notificationOwner) return;
  notificationRevision++;
  notificationRows = notificationRows.filter(row => row.id !== event.row.id);
  if (event.type !== 'delete') notificationRows.push(event.row);
  notificationRows.sort((a,b) => b.created_at.localeCompare(a.created_at) || b.id.localeCompare(a.id));
  renderBell();
  void markChatRead().catch(showFlowError);
}
// 登出時清除通知訂閱、清單和本分頁的暫時狀態。
function stopNotifications() {
  notificationGeneration++;
  notificationCancel?.(); notificationCancel = null;
  notificationOwner = null; notificationRows = []; notificationsOpen = false;
  try { localStorage.removeItem(presenceKey); } catch (_) {}
  renderBell();
}
// 登入後訂閱自己的通知，處理訂閱尚未完成就登出的情況。
async function watchNotifications() {
  stopNotifications();
  if (!flow.user) return;
  notificationOwner = flow.user.id;
  const generation = notificationGeneration;
  const cancel = await Store.subscribe('notifications',{user_id:notificationOwner},receiveNotification);
  if (generation !== notificationGeneration) { cancel(); return; }
  notificationCancel = cancel;
  await refreshNotifications();
}
// 鈴鐺開關清單，點通知後回到聊天並讀取新訊息。
document.addEventListener('click',function(event) {
  if (event.target.closest('#notification-bell')) {
    notificationsOpen = !notificationsOpen; renderBell();
    void refreshNotifications();
  }
  const target = event.target.closest('[data-notification-id]');
  const notification=target&&notificationRows.find(row=>row.id===target.dataset.notificationId);
  if (!notification) return;
  notificationsOpen = false; renderBell();
  if (!flow.member?.group_id) { toast('分組完成後才能進入聊天'); return; }
  if(notification.type==='handoff'){
    navigate('tasks');
    void Store.update('notifications',notification.id,{read:true}).then(refreshNotifications).catch(showFlowError);
  }else{
    navigate('chat');
    void markChatRead().then(refreshNotifications).catch(showFlowError);
  }
});
// 心跳讓意外關閉的分頁狀態自然失效，正常離開則直接清除。
setInterval(() => publishChatPresence(),5000);
window.addEventListener('pagehide',function() {
  try { localStorage.removeItem(presenceKey); } catch (_) {}
  if (closeChat) closeChat();
  notificationCancel?.();
});
// ===== 登入與班級 =====
let refreshQueue = Promise.resolve(), quizQueue = Promise.resolve(), refreshTimer;
// 判斷目前使用者是否為此班老師。
function isTeacher(){return flow.classroom?.teacher_id === flow.user?.id && !!flow.user;}
// 取得真實帳號或假同學的顯示名稱。
function memberName(member) {
  if (member.user_id.startsWith('fake-')) {
    const index = Number(member.user_id.split('-').pop());
    const student = students[index % students.length];
    return student.name + (index >= students.length ? ` ${Math.floor(index/students.length)+1}` : '');
  }
  return flow.profiles.find(profile => profile.id === member.user_id)?.display_name || '同學';
}
// 沿用所有組別卡片，老師與學生看到相同資料。
function allGroups() {
  return '<h2 class="section-gap">所有組別</h2>'+state.groups.map((group,index) => {
    const cv = coverage(group);
    return `<div class="card"><h3>第 ${index+1} 組・${group.length} 人</h3><p>${group.map(member => esc(member.name)).join('、')}</p><small>角色涵蓋 ${cv.roles} / 9・類型涵蓋 ${cv.types.size} / 3</small></div>`;
  }).join('');
}
// 取消上一個班級的訂閱，防止登出後收到舊資料。
function unsubscribeClass() {
  clearTimeout(refreshTimer);
  flow.generation++;
  flow.subscriptions.forEach(cancel => cancel());
  flow.subscriptions = [];
}
// 合併同一輪通知，等 storage 事件處理完後再讀取整張表。
function scheduleClassRefresh() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => { void refreshClass(); }, 0);
}
// 將錯誤顯示在入口頁或 Toast。
function showFlowError(error) {
  flow.error = error.message || '目前無法完成操作';
  if (document.querySelector('#entry').hidden) toast(flow.error);
  else {
    const message = document.querySelector('#flow-error');
    if (message) message.textContent = flow.error;
    else render();
  }
}
// 排隊重新讀取資料，避免較舊的非同步結果覆蓋新畫面。
function refreshClass() {
  const generation = flow.generation;
  refreshQueue = refreshQueue.then(async () => {
    if (!flow.classroom || generation !== flow.generation) return;
    const id = flow.classroom.id;
    const [classroom, roster, profiles, groupRows] = await Promise.all([
      Store.get('classes', id), Store.list('class_members', {class_id:id}),
      Store.list('profiles'), Store.list('groups', {class_id:id})
    ]);
    if (generation !== flow.generation) return;
    if (!classroom) throw new Error('找不到這個班級');
    const wasGrouped = flow.classroom.status === 'grouped';
    Object.assign(flow, {classroom, roster, profiles, groupRows});
    flow.member = roster.find(member => member.user_id === flow.user.id) || null;
    window.Game.setMembers(roster,flow.member);
    if (classroom.status === 'grouped') {
      // 返回前景時也比對專案進度，補回離線期間錯過的開始或交接通知。
      const current=groupRows.find(group=>group.id===work.groupId);
      if(current && work.ready && current.current_stage!==work.group.current_stage)scheduleWorkRefresh();
      state.groups = groupRows.sort((a,b) => a.group_no-b.group_no).map(group =>
        roster.filter(member => member.group_id === group.id).map(member => ({
          id:member.user_id === flow.user.id ? 'me' : member.user_id,
          name:memberName(member), roles:member.roles
        })));
      if (!wasGrouped) { location.hash = 'group'; save(); }
    }
    if (classroom.status !== 'collecting' || isTeacher() || flow.member?.ready) render();
    if (classroom.status === 'collecting' && roster.filter(member => member.ready).length >= classroom.class_size) {
      await startGrouping(false);
    }
  }).catch(showFlowError);
  return refreshQueue;
}
// 載入班級並先訂閱再查詢，避免初始化時漏掉更新。
async function openClass(classroom) {
  const wasLoaded=flow.loaded;flow.loaded=false;
  try {
    leaveClassView();
    flow.classroom = classroom;
    flow.classChoices = [classroom,...flow.classChoices.filter(item=>item.id!==classroom.id)];
    flow.error = '';
    sessionStorage.setItem('ga_active_class_'+flow.user.id, classroom.id);
    const generation = flow.generation;
    for (const [table, filter] of [['classes',{id:classroom.id}], ['class_members',{class_id:classroom.id}], ['groups',{class_id:classroom.id}]]) {
      const cancel = await Store.subscribe(table, filter, scheduleClassRefresh);
      if (generation !== flow.generation) { cancel(); return; }
      flow.subscriptions.push(cancel);
    }
    await refreshClass();
    state = {...readState(), groups:state.groups};
    if (flow.member) {
      state.answers = flow.member.answers || [];
      state.result = state.answers.length === questions.length && state.answers.every((answer,index) => questions[index].options[answer])
        ? scoreQuiz(state.answers) : null;
      state.quizStarted = state.quizStarted || state.answers.length > 0;
      if (!state.result) state.question = Math.min(state.answers.length, questions.length-1);
    }
    if (flow.classroom.status === 'grouped') {
      const rememberedTab = sessionStorage.getItem('ga_active_tab_'+flow.user.id+'_'+classroom.id);
      location.hash = ['quiz','group','chat','tasks','avatar'].includes(rememberedTab) ? rememberedTab : flow.member?.avatar?.saved ? 'tasks' : 'group';
    }
    else if (!isTeacher() && !flow.member?.ready) location.hash = 'quiz';
  } finally {
    flow.loaded=wasLoaded;render();
  }
}
// 切班前保存個人進度並卸載舊班級的畫面和訂閱。
function leaveClassView() {
  if(flow.classroom)save();
  if(street){street.unmount();street=null;}
  if(closeChat){closeChat();closeChat=null;}
  if(closeAvatarEditor){closeAvatarEditor();closeAvatarEditor=null;}
  stopIcebreaker();stopWork();unsubscribeClass();clearTimeout(answerTimer);
  flow.classroom=null;flow.member=null;flow.roster=[];flow.profiles=[];flow.groupRows=[];
  state=initialState();resetTaskEditor();window.Game.setMembers([],null);
}
// 同一帳號的全部班級去重；登入時多班必選，重新整理則恢復已選班級。
async function restoreFlow(chooseClass = false) {
  flow.loaded = false;
  try {
    const googleReturn = sessionStorage.getItem('ga_google_pending') === 'true';
    sessionStorage.removeItem('ga_google_pending');
    flow.user = await Store.currentUser();
    await window.Game.initialize(flow.user);
    await watchNotifications();
    flow.classChoices=[];
    if (flow.user) {
      const remembered = sessionStorage.getItem('ga_active_class_'+flow.user.id);
      const memberships = await Store.list('class_members', {user_id:flow.user.id});
      const owned = await Store.list('classes', {teacher_id:flow.user.id});
      const candidates = [...owned, ...(await Promise.all(memberships.map(member => Store.get('classes',member.class_id)))).filter(Boolean)];
      flow.classChoices = [...new Map(candidates.map(item=>[item.id,item])).values()]
        .sort((a,b)=>b.created_at.localeCompare(a.created_at));
      const classroom = flow.classChoices.find(item=>item.id===remembered);
      if(sessionStorage.getItem('ga_pending_code')) flow.view='join';
      else if(flow.classChoices.length>1 && (chooseClass || googleReturn || !classroom)) flow.view='choose';
      else if(classroom || flow.classChoices[0]) await openClass(classroom || flow.classChoices[0]);
      else flow.view='home';
    }
  } finally {
    flow.loaded = true;
    render();
  }
}
// Google 按鈕只啟動轉址；失敗時恢復按鈕，讓使用者可重試。
async function loginWithGoogle() {
  flow.redirecting=true;render();
  sessionStorage.setItem('ga_google_pending','true');
  try { await Store.signInWithGoogle(); }
  catch(error){
    flow.redirecting=false;sessionStorage.removeItem('ga_google_pending');render();throw error;
  }
}
// 以伺服器讀回的清單選班，不接受任意傳入的班級資料。
async function selectClass(id) {
  const classroom=flow.classChoices.find(item=>item.id===id);
  if(!classroom)throw new Error('找不到這個班級，重新登入後再試');
  await quizQueue;await workOperations.catch(()=>{});await window.Game.idle();
  flow.view='home';await openClass(classroom);
}
// 保存測驗草稿，等待寫入後才允許準備分組。
function persistQuiz() {
  if (!flow.member) return Promise.resolve();
  const id = flow.member.id, answers = [...state.answers];
  quizQueue = quizQueue.catch(() => {}).then(() => Store.update('class_members',id,{answers}));
  return quizQueue;
}
// 建立合法且不重複的六碼班級代碼。
async function createClass() {
  const name = document.querySelector('#class-name').value.trim();
  const classSize = Number(document.querySelector('#class-size').value);
  const groupCount = Number(document.querySelector('#group-count').value);
  const demoFill = document.querySelector('#demo-fill').checked;
  if (!name) throw new Error('填寫班級名稱');
  if (!Number.isInteger(classSize) || classSize < 2 || classSize > 60) throw new Error('班級人數須為 2～60 的整數');
  if (!Number.isInteger(groupCount) || groupCount < 1 || groupCount > classSize) throw new Error('組數須為 1～班級人數的整數');
  await openClass(await insertClass({name,class_size:classSize,group_count:groupCount,demo_fill:demoFill}));
}
// 產生不重複的六碼代碼並建立班級，目前帳號為老師。
async function insertClass(fields) {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (let attempt=0; attempt<20; attempt++) {
    const code = Array.from(crypto.getRandomValues(new Uint8Array(6)), value => alphabet[value % alphabet.length]).join('');
    if ((await Store.list('classes',{code})).length) continue;
    try {
      return await Store.insert('classes',{id:'class-'+code,code,teacher_id:flow.user.id,status:'collecting',...fields});
    } catch (error) {
      if (await Store.get('classes','class-'+code)) continue;
      throw error;
    }
  }
  throw new Error('暫時無法產生班級代碼，再試一次');
}
// 學生測試入口：TEST 從測驗開始；GROUP 自動作答並直接分好組。兩者都以訪客身分進入一個有假同學的新班級。
const TEST_ENTRY_CODES = {TEST:'quiz', GROUP:'grouped'}, TEST_FAKE_COUNT = 9, TEST_GROUP_COUNT = 2;
async function enterTestClass() {
  const mode = TEST_ENTRY_CODES[document.querySelector('#test-code').value.trim().toUpperCase()];
  if (!mode) throw new Error('測試代碼不正確');
  const submit = document.querySelector('[data-flow="test"] button');
  submit.disabled = true; submit.textContent = '正在建立測試班級⋯';
  try { await createTestClass(mode); }
  catch (error) { throw new Error('建立測試班級失敗：'+(error.message || '未知錯誤')+'。可以再按一次「進入測試班級」重試'); }
  finally { if (submit.isConnected) { submit.disabled = false; submit.textContent = '進入測試班級'; } }
}
// 先以自己為老師建班，加入自己與已準備的假同學，最後把老師換成虛擬帳號，自己就只是學生。
async function createTestClass(mode) {
  sessionStorage.removeItem('ga_pending_code');
  flow.user = await Store.signIn('測試學生');
  const classroom = await insertClass({name:'測試班級',class_size:TEST_FAKE_COUNT+1,group_count:TEST_GROUP_COUNT,demo_fill:true});
  // GROUP 模式用固定答案作答並準備好，回到一般流程後人數到齊就會自動分組。
  const answers = mode === 'grouped' ? questions.map((question,index) => index % question.options.length) : [];
  const myRoles = answers.length ? scoreQuiz(answers).myRoles : [];
  await Store.insert('class_members',{id:classroom.id+':'+flow.user.id,class_id:classroom.id,user_id:flow.user.id,
    answers,roles:myRoles,primary_role:myRoles[0] || null,ready:answers.length>0,group_id:null,avatar:{...window.DEFAULT_AVATAR},coins:0});
  for (let index=0; index<TEST_FAKE_COUNT; index++) {
    const student = students[index % students.length];
    await Store.insert('class_members',{class_id:classroom.id,user_id:`fake-${classroom.id}-${index}`,
      answers:[],roles:[...student.roles],primary_role:student.roles[0],ready:true,group_id:null,
      avatar:{...window.DEFAULT_AVATAR},coins:0});
  }
  await Store.update('classes',classroom.id,{teacher_id:'test-teacher'});
  // 交給一般流程恢復班級；TEST 模式在自己按「準備分組」後人數到齊，就會自動分組。
  sessionStorage.setItem('ga_active_class_'+flow.user.id, classroom.id);
  await restoreFlow();
  if (flow.classroom?.id !== classroom.id) throw new Error('班級已建立但沒有成功打開');
}
// 以班級代碼加入，重複加入同班時沿用原本的成員資料。
async function joinClass() {
  const code = document.querySelector('#class-code').value.trim().toUpperCase();
  const [classroom] = await Store.list('classes',{code});
  if (!classroom) throw new Error('找不到這個班級');
  if (classroom.status === 'grouped') throw new Error('這個班級已經分組完成');
  if (classroom.status !== 'collecting') throw new Error('這個班級正在分組');
  if (classroom.teacher_id === flow.user.id) { await openClass(classroom); return; }
  const id = classroom.id+':'+flow.user.id;
  let member = await Store.get('class_members',id);
  if (!member) {
    if ((await Store.list('class_members',{class_id:classroom.id})).length >= classroom.class_size) throw new Error('這個班級人數已滿');
    try {
      member = await Store.insert('class_members',{id,class_id:classroom.id,user_id:flow.user.id,
        answers:[],roles:[],primary_role:null,ready:false,group_id:null,avatar:{...window.DEFAULT_AVATAR},coins:0});
    } catch (error) {
      member = await Store.get('class_members',id);
      if (!member) throw error;
    }
  }
  const latest = await Store.get('classes',classroom.id);
  if (latest.status !== 'collecting') throw new Error(latest.status === 'grouped' ? '這個班級已經分組完成' : '這個班級正在分組');
  await openClass(latest);
}
// 送出測驗結果，交由所有畫面的訂閱檢查是否到齊。
async function readyForGrouping() {
  if (!state.result || state.answers.length !== questions.length) throw new Error('先完成測驗');
  await quizQueue;
  const classroom = await Store.get('classes',flow.classroom.id);
  if (classroom.status !== 'collecting') { await refreshClass(); return; }
  await Store.update('class_members',flow.member.id,{answers:[...state.answers],roles:[...state.result.myRoles],
    primary_role:state.result.myRoles[0],ready:true});
  await refreshClass();
  render();
}
// 使用假同學補滿時，允許一位已準備學生進行 demo 分組。
function minEarlyReady(classroom) { return classroom.demo_fill ? 1 : 2; }
// 搶到班級狀態的人才可補假同學、分組及寫回結果。
async function startGrouping(early) {
  const classroom = await Store.get('classes',flow.classroom.id);
  if (!classroom || classroom.status !== 'collecting') return;
  if (early && classroom.teacher_id !== flow.user.id) throw new Error('只有老師能提前開始分組');
  const ready = (await Store.list('class_members',{class_id:classroom.id})).filter(member => member.ready);
  if (early && ready.length < minEarlyReady(classroom)) throw new Error(`至少需要 ${minEarlyReady(classroom)} 位已準備的學生才能分組`);
  if (!early && ready.length < classroom.class_size) return;
  if (!await Store.updateIf('classes',classroom.id,{status:'collecting'},{status:'grouping'})) return;
  const insertedGroups = [], insertedFakes = [], assigned = [];
  try {
    const participants = (await Store.list('class_members',{class_id:classroom.id})).filter(member => member.ready);
    if (classroom.demo_fill) {
      for (let index=0; participants.length<classroom.class_size; index++) {
        const student = students[index % students.length];
        const fake = await Store.insert('class_members',{class_id:classroom.id,user_id:`fake-${classroom.id}-${index}`,
          answers:[],roles:[...student.roles],primary_role:student.roles[0],ready:true,group_id:null,
          avatar:{...window.DEFAULT_AVATAR},coins:0});
        participants.push(fake); insertedFakes.push(fake.id);
      }
    }
    const groups = formGroups(participants.map(member => ({id:member.user_id,roles:member.roles})),null,classroom.group_count);
    for (let index=0; index<groups.length; index++) {
      const group = await Store.insert('groups',{class_id:classroom.id,group_no:index+1,current_stage:'plan',
        mascot_form:'egg',mascot_palette:'think',mascot_accessory:'pet-none',mascot_food:0});
      insertedGroups.push(group.id);
      for (const student of groups[index]) {
        const member = participants.find(item => item.user_id === student.id);
        await Store.update('class_members',member.id,{group_id:group.id});
        assigned.push(member.id);
      }
    }
    await Store.update('classes',classroom.id,{status:'grouped'});
  } catch (error) {
    // 寫入失敗時先清理本次結果，再開放重試，不留下半套分組。
    for (const id of assigned) await Store.update('class_members',id,{group_id:null});
    for (const id of insertedGroups) await Store.remove('groups',id);
    for (const id of insertedFakes) await Store.remove('class_members',id);
    await Store.update('classes',classroom.id,{status:'collecting'});
    throw error;
  }
}
// 顯示登入、開班、加入和等待入口，不改動原測驗與結果樣式。
function renderEntry() {
  const el = document.querySelector('#entry');
  const classroom = flow.classroom;
  const gated = !flow.loaded || !flow.user || !classroom || classroom.status === 'grouping' ||
    (classroom.status === 'collecting' && (isTeacher() || flow.member?.ready)) ||
    (classroom.status === 'grouped' && !isTeacher() && !flow.member?.group_id);
  el.hidden = !gated;
  document.querySelector('#account').hidden = !flow.user;
  document.querySelector('#nickname').textContent = flow.user?.display_name || '';
  document.querySelector('#choose-class').hidden = !flow.user || !flow.classChoices.length;
  renderBell();
  document.querySelector('#reset').hidden = !flow.user || isTeacher();
  document.querySelector('nav').hidden = gated;
  if (!gated) return false;
  activeTab = 'entry';
  for (const id of ['quiz','group','chat','tasks','avatar']) document.getElementById(id).hidden = true;
  renderAvatar('entry'); renderChat('entry'); renderTasks();
  document.querySelector('#step').textContent = classroom?.name || '';
  let title = '登入', html = '';
  if (!flow.loaded) { title='載入中'; html='<p>正在讀取資料…</p>'; }
  else if (!flow.user) { title='互補分組'; html=`<div class="login">
    <section class="login-hero"><p class="login-kicker">課堂分組小幫手</p><h2>做完角色測驗，找到能力互補的組員</h2><p>系統依測驗結果分組，再到像素小鎮一起認領任務、繳交進度。</p>
      <ol class="login-steps"><li><strong>1</strong>角色測驗</li><li><strong>2</strong>互補分組</li><li><strong>3</strong>小鎮分工</li></ol></section>
    ${window.CONFIG.ALLOW_GUEST===true?loginChooser():`<div class="card stack login-card"><h2>登入開始</h2>
      <label>班級代碼（學生選填）<input id="entry-code" type="text" maxlength="6" autocomplete="off" placeholder="老師給的 6 碼代碼" value="${esc(sessionStorage.getItem('ga_pending_code')||'')}" ${flow.redirecting?'disabled':''}></label>
      ${googleButton('btn-primary')}</div>
    <p class="muted login-foot">老師登入後選「建立班級」，把班級代碼給學生就能開始。</p>`}</div>`; }
  else if (!classroom) {
    title = '班級首頁';
    if (flow.view === 'choose') {
      title='選擇班級';
      html='<div class="stack">'+flow.classChoices.map(item=>`<button type="button" class="btn-secondary class-choice" data-class-id="${esc(item.id)}"><strong>${esc(item.name)}</strong><span>${item.teacher_id===flow.user.id?'老師':'學生'} · ${esc(item.code)}</span></button>`).join('')+button('建立或加入其他班級','flow-home','btn-ghost')+switchIdentity()+'</div>';
    } else if (flow.view === 'create') {
      title='建立班級';
      html=`<form data-flow="create" class="card stack"><label>班級名稱<input id="class-name" type="text"></label><label>班級人數 N<input id="class-size" type="number" min="2" max="60" value="21"></label><label>組數 G<input id="group-count" type="number" min="1" max="60" value="4"></label><label class="todo"><input id="demo-fill" type="checkbox">用假同學補滿人數（demo）</label><button class="btn-primary">建立班級</button>${button('返回','flow-home','btn-ghost')}</form>`;
    } else if (flow.view === 'join') {
      title='加入班級';
      const pendingCode=sessionStorage.getItem('ga_pending_code')||'';sessionStorage.removeItem('ga_pending_code');
      html=`<form data-flow="join" class="card stack"><label>班級代碼<input id="class-code" type="text" maxlength="6" autocomplete="off" value="${esc(pendingCode)}"></label><button class="btn-primary">加入班級</button>${button('返回','flow-home','btn-ghost')}</form>${switchIdentity()}`;
    } else html=`<div class="stack">${button('我是老師：建立班級','flow-create')}${button('我是學生：加入班級','flow-join','btn-secondary')}${switchIdentity()}</div>`;
  } else {
    const count = flow.roster.filter(member => member.ready).length;
    title = classroom.status === 'grouping' ? '正在分組' : isTeacher() ? '班級準備狀態' : '等待分組';
    html=`<article class="card"><p>班級代碼</p><p class="class-code">${esc(classroom.code)}</p><p role="status">已準備 ${count} / ${classroom.class_size}${!isTeacher() && classroom.status === 'collecting' ? '，人數到齊會自動分組' : ''}</p>`;
    if (classroom.status === 'grouping') html+='<p>正在建立組別，完成後會自動顯示結果。</p>';
    else if (classroom.status === 'grouped') html+='<p>老師提前開始分組時，你尚未準備，本次未編入組別。</p>';
    if (isTeacher()) {
      html+=`<h2>已加入的學生</h2>${flow.roster.length ? flow.roster.map(member => `<p>${esc(memberName(member))}：${member.ready ? '已準備' : '尚未準備'}</p>`).join('') : '<p>尚無學生加入</p>'}`;
      if (classroom.status === 'collecting') html+=button('提前開始分組','early')+(count<minEarlyReady(classroom) ? `<p>至少需要 ${minEarlyReady(classroom)} 位已準備的學生才能分組</p>` : '');
    }
    html+='</article>';
  }
  document.querySelector('#title').textContent = title;
  el.innerHTML=html+`<p id="flow-error" class="error" role="alert">${esc(flow.error)}</p>`;
  return true;
}
// Google 登入按鈕，老師分頁和學生分頁共用。
function googleButton(cls) {
  return `<button type="button" class="${cls} google-signin" data-action="google" ${flow.redirecting?'disabled':''}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h5.4c-.3 1.3-1 2.3-2 3-1 .7-2 1-3.4 1a6.1 6.1 0 1 1 0-12.2c1.5 0 2.8.5 3.8 1.5l3-3A10.3 10.3 0 1 0 12 22c5.9 0 9.6-4.1 9.6-9.8Z"/></svg>
      <span>${flow.redirecting?'正在跳轉到 Google⋯':'用 Google 帳號登入'}</span></button>`;
}
// 登入頁分成老師、學生、測試三個入口，一次只顯示選到的那一個。
function loginChooser() {
  const off=flow.redirecting?'disabled':'';
  const roles=[['student','學生登入','用班級代碼'],['teacher','老師登入','建立班級'],['test','測試登入','demo 試玩']];
  const tabs=roles.map(([id,label,hint])=>`<button type="button" role="tab" class="login-role" aria-selected="${loginRole===id}" data-action="login-role-${id}"><strong>${label}</strong><span>${hint}</span></button>`).join('');
  let panel;
  if(loginRole==='teacher')panel=`<div class="stack"><h3>老師登入</h3><p class="muted">用 Google 帳號登入，登入後選「建立班級」，把 6 碼班級代碼給學生。</p>${googleButton('btn-primary')}</div>`;
  else if(loginRole==='test')panel=`<form data-flow="test" class="stack"><h3>測試登入</h3><p class="muted">給 demo 和試玩用，輸入測試代碼會進到一個有假同學的測試班級。</p><label>測試代碼<input id="test-code" type="text" maxlength="6" autocomplete="off" ${off}></label><button class="btn-primary" ${off}>進入測試班級</button></form>`;
  else panel=`<form data-flow="signin" class="stack"><h3>學生登入</h3><p class="muted">填老師給的班級代碼和暱稱就能加入，不用 Google 帳號。</p><label>班級代碼<input id="entry-code" type="text" maxlength="6" autocomplete="off" placeholder="老師給的 6 碼代碼" value="${esc(sessionStorage.getItem('ga_pending_code')||'')}" ${off}></label><label>暱稱<input id="display-name" type="text" autocomplete="nickname" ${off}></label><button class="btn-primary" ${off}>加入班級</button></form><p class="login-divider"><span>想用 Google 帳號也可以</span></p>${googleButton('btn-secondary')}`;
  return `<div class="card stack login-card"><h2>選擇登入身分</h2><div class="login-roles" role="tablist" aria-label="登入身分">${tabs}</div>${panel}</div>`;
}
// 還沒進班級時提示目前帳號，並提供登出換身分（老師帳號改用學生身分加入時用）。
function switchIdentity() {
  return `<p class="muted switch-identity">目前登入：${esc(flow.user?.display_name||flow.user?.email||'訪客')}</p>${button('登出，換一個身分','signout','btn-ghost')}`;
}
// 登入前填的班級代碼先暫存，登入後直接帶到加入班級。
function savePendingCode() {
  const code=(document.querySelector('#entry-code')?.value||'').trim().toUpperCase();
  if(code)sessionStorage.setItem('ga_pending_code',code);else sessionStorage.removeItem('ga_pending_code');
}
// 防止連按造成重複送出，並統一處理非同步錯誤。
async function runFlow(action) {
  if (flow.busy) return;
  flow.busy = true; flow.error='';
  try { await action(); } catch (error) { showFlowError(error); }
  finally { flow.busy=false; }
}
// 表單送出只經 Store 執行登入、開班與加入。
document.addEventListener('submit',function(event) {
  const form = event.target.closest('[data-flow]');
  if (!form) return;
  event.preventDefault();
  void runFlow(async () => {
    if (form.dataset.flow === 'signin') {
      savePendingCode();
      await Store.signIn(document.querySelector('#display-name').value);
      await restoreFlow(true);
      // 有填班級代碼就直接加入，不用再按一次。
      if(!flow.classroom && flow.view==='join' && document.querySelector('#class-code')?.value) await joinClass();
    } else if (form.dataset.flow === 'test') await enterTestClass();
    else if (form.dataset.flow === 'create') await createClass();
    else await joinClass();
  });
});
// 更新四個分頁及導覽狀態。
// 每一頁上方顯示下一步要做什麼；按 × 收起後，同一句提示這次登入不再出現。
function showHint(text) {
  let bar = document.querySelector('#hint');
  if (!bar) {
    bar = document.createElement('p');
    bar.id = 'hint'; bar.className = 'step-hint'; bar.setAttribute('role','status');
    bar.innerHTML = '<span></span><button type="button" class="btn-ghost" aria-label="收起提示">×</button>';
    bar.querySelector('button').addEventListener('click', () => {
      try { sessionStorage.setItem('ga_hint_off_' + bar.dataset.text, '1'); } catch {}
      bar.hidden = true;
    });
    document.querySelector('#title').after(bar);
  }
  let off = false;
  try { off = !!sessionStorage.getItem('ga_hint_off_' + text); } catch {}
  bar.dataset.text = text || '';
  bar.querySelector('span').textContent = text || '';
  bar.hidden = !text || off;
}
// 等待分組時的提示。
function entryHint() {
  if (!flow.loaded || !flow.user || !flow.classroom || isTeacher()) return '';
  if (flow.classroom.status === 'grouping') return '正在分組，稍等一下就會跳到分組結果。';
  if (flow.member?.ready) return '你已準備好了，全班到齊會自動分組，這頁會自己更新。';
  return '';
}
// 依目前分頁和進度，告訴使用者下一步要做什麼。
function pageHint(tab) {
  if (isTeacher()) return '';
  const touch = matchMedia('(pointer: coarse)').matches;
  if (tab === 'quiz') {
    if (state.result) return flow.member?.ready ? '' : '看完你的角色後，按下面的「準備分組」。';
    return state.quizStarted ? '點最像你的選項，會自動跳到下一題。' : '按「開始測驗」，回答 12 題就知道你的團隊角色。';
  }
  if (tab === 'group') {
    if (!members().length) return '';
    return !window.Game.get().icebreakerDone && typeof window.mountIcebreaker === 'function'
      ? '看完組員與分工建議後，按「開始組隊」進入聊天，先玩 30 秒破冰問答。'
      : '看完組員與分工建議後，按「開始組隊」進入組員聊天。';
  }
  if (tab === 'chat') {
    if (!members().length) return '';
    if (icebreaker) return '玩完問答，查看組員介紹，再按「認識大家了，開始聊天」。';
    if (!closeChat) return '';
    return window.Game.get().avatarDone
      ? '和組員打聲招呼，聊完按「分工」繼續。'
      : '和組員打聲招呼，聊完按「分工」設定角色造型，再進入小鎮。';
  }
  if (tab === 'avatar') return '選好膚色、髮型和衣服，可以在下面小地圖試走，好了按「完成，進入街道」。';
  if (tab === 'tasks' && members().length) {
    const finished = state.currentStage === null;
    if(state.step==='B' && state.teamTasks?.some(t=>t.stage===state.currentStage&&!t.delivered_at&&!state.assignments[t.id])){
      return simpleMode()?'本階段還有未認領的任務，請按「認領這項任務」補上負責人。':'請到任務告示牌補領本階段還沒有負責人的任務。';
    }
    if (simpleMode()) {
      if (state.step === 'A') return '在下面認領任務，全組都認領好後按最下面的「開始專案」。';
      if (finished) return '專案完成了！想回小鎮看看可以按上面的「小鎮模式」。';
      if (work.ready && !state.teamTasks.some(task => task.stage === state.currentStage && !task.delivered_at && state.assignments[task.id] === 'me')) {
        return '本階段沒有待你繳交的任務，可以查看全組進度或到「聊天」討論。';
      }
      return '勾完你負責的待辦，再按「繳交我的任務」。想回小鎮可以按上面的「小鎮模式」。';
    }
    const move = touch ? '用畫面上的方向鈕' : '用方向鍵或 WASD ';
    const act = touch ? '按 A ' : '按空白鍵';
    if (state.step === 'A') return move + '走到任務告示牌，' + act + '打開，全組認領好任務後按「開始專案」。';
    if (finished) return '專案完成了！可以去遊戲機或換裝屋逛逛。';
    return '到任務告示牌' + act + '勾完你的待辦，再走到繳交處' + act + '交付；不是你的階段可以去遊戲機或換裝屋。';
  }
  return '';
}
function render() {
  if (renderEntry()) { showHint(entryHint()); return; }
  const requested = location.hash.slice(1);
  const tabs = [['quiz','測驗','user'],['group','分組','people'],['chat','聊天','chat'],['tasks','分工','list']];
  const hasGroup = members().length>0;
  // 首次從分工開啟換裝屋時，班級同步可能比存檔回呼更早完成。
  const savingLook = document.querySelector('#avatar').getAttribute('aria-busy') === 'true';
  const avatar = hasGroup && (requested==='avatar' || (requested==='tasks' && (!window.Game.get().avatarDone || savingLook)));
  const tab = isTeacher() ? 'group' : avatar?'avatar':tabs.some(([id])=>id===requested)?requested:requested==='avatar'?'group':'quiz';
  const current = avatar?'tasks':tab;
  activeTab = tab;
  if(flow.user && flow.classroom)sessionStorage.setItem('ga_active_tab_'+flow.user.id+'_'+flow.classroom.id,tab);
  tabs.forEach(([id]) => document.getElementById(id).hidden=id!==tab);
  document.querySelector('#step').textContent = `步驟 ${tabs.findIndex(([id])=>id===current)+1} / 4`;
  document.querySelector('#title').textContent = {quiz:'團隊角色測驗',group:'互補分組',chat:'組員聊天',tasks:'分組小鎮街道',avatar:'捏你的小人'}[tab];
  document.querySelector('nav').innerHTML = (isTeacher() ? tabs.filter(([id])=>id==='group') : tabs.filter(([id])=>id!=='quiz'||!flow.member?.ready||current==='quiz')).map(([id,label,symbol]) => `<a href="#${id}" class="${id===current?'active':''}" ${id===current?'aria-current="page"':''}>${icon(symbol)}<span>${label}</span></a>`).join('');
  renderQuiz();
  renderGroup();
  renderAvatar(tab);
  renderChat(tab);
  renderTasks();
  paintPortraits();
  showHint(pageHint(tab));
}
// 處理按鈕與測驗作答。
document.addEventListener('click',function(event){
const action=event.target.closest('[data-action]')?.dataset.action;
if(action==='google'){event.preventDefault();savePendingCode();if(!flow.redirecting)void runFlow(loginWithGoogle);return;}
if(action?.startsWith('login-role-')){loginRole=action.slice(11);render();return;}
const classId=event.target.closest('[data-class-id]')?.dataset.classId;
if(classId){void runFlow(()=>selectClass(classId));return;}
if(action==='choose-class'){void runFlow(async()=>{await quizQueue;await workOperations.catch(()=>{});await window.Game.idle();leaveClassView();flow.view='choose';location.hash='';render();});return;}
if(action?.startsWith('flow-')){event.preventDefault();flow.view=action.slice(5);flow.error='';render();return;}
if(action==='signout'){
  void runFlow(async()=>{await quizQueue;await workOperations.catch(()=>{});await window.Game.idle();clearTimeout(answerTimer);
    // 街道卸載時會保存位置並讀取目前狀態，必須在清空帳號前完成。
    if(street){const previousStreet=street;street=null;previousStreet.unmount();}
    if(closeChat){closeChat();closeChat=null;}
    if(closeAvatarEditor){closeAvatarEditor();closeAvatarEditor=null;}
    stopIcebreaker();
    stopNotifications();
    stopWork();
    try{await Store.signOut();}catch(error){console.warn(error);}
    unsubscribeClass();window.Game.stop();
    flow.user=null;flow.classroom=null;flow.member=null;flow.roster=[];flow.groupRows=[];flow.classChoices=[];flow.redirecting=false;flow.view='home';
    state=initialState();resetTaskEditor();location.hash='';render();});return;
}
if(action==='early'){void runFlow(async()=>{await startGrouping(true);await refreshClass();});return;}
if(action==='ready'){void runFlow(readyForGrouping);return;}
if(!flow.loaded || !flow.user || !flow.classroom || isTeacher())return;
const answer=event.target.closest('[data-answer]');
if(answer){
  if(flow.classroom.status!=='collecting'||flow.member?.ready)return;
  clearTimeout(answerTimer);const n=state.question;state.answers[n]=Number(answer.dataset.answer);
  save();renderQuiz();
  void persistQuiz().catch(showFlowError);
  answerTimer=setTimeout(()=>{if(n===questions.length-1){state.result=scoreQuiz(state.answers);}else state.question=n+1;save();render();},300);return;
}
if(!action)return;clearTimeout(answerTimer);
if(action.startsWith('go-')){navigate(action.slice(3));return;}
if(action==='start'||action==='restart'){
  if(flow.classroom.status!=='collecting'||flow.member?.ready){toast('準備或分組後不能重新作答');return;}
  state.answers=[];state.result=null;state.quizStarted=true;state.question=0;state.groups=[];state.method=null;clearTasks();
  void persistQuiz().catch(showFlowError);
}else if(action==='previous'){state.question=Math.max(0,state.question-1);}
else if(action.startsWith('method-')){state.method=action.slice(7);}else if(action.startsWith('task-')){
  const run=['task-save','task-delete','task-confirm-restore'].includes(action)?runSetup:runWork;
  void run(()=>handleTaskAction(action));return;
}else if(action.startsWith('claim-')){
  void runWork(()=>claimMissingTask(action.slice(6)));return;
}else if(action==='suggest'){suggest();return;}else if(action==='project'){
  void runSetup(startProject);return;
}else if(action==='view-simple'||action==='view-town'){setSimpleMode(action==='view-simple');window.scrollTo(0,0);}
else if(action==='progress-open'||action==='progress-close'){try{sessionStorage.setItem('ga_progress',action==='progress-open'?'open':'closed');}catch{}renderStreetProgress();return;}
else if(action==='simple-meeting'){state.meetingDone=true;}
else if(action==='simple-deliver'){void runWork(deliverTasks);return;}
else if(action==='icebreaker-replay'){window.Game.get().icebreakerDone=false;window.Game.save();if(closeChat){closeChat();closeChat=null;}render();return;}
save();render();});
// 簡潔模式勾待辦，第一次完成一樣領金幣和 1 份飼料（回小鎮可以餵吉祥物）。
document.addEventListener('change',function(event){
  const input=event.target;if(input.dataset.simpleCheck===undefined)return;
  const index=Number(input.dataset.simpleCheck),checked=input.checked,stage=state.currentStage;
  const entry=stageGuide().groups.find(group=>group.steps.some(step=>step.index===index)),step=entry?.steps.find(item=>item.index===index);
  if(!step)return;
  input.disabled=true;
  void runWork(()=>setStreetCheck(index,checked)).then(saved=>{
    if(saved&&checked&&!step.checked)return window.Game.reward('todoChecked',stage+':'+entry.task.id+':'+entry.steps.indexOf(step),true).then(amount=>{if(!amount)return;const game=window.Game.get();game.street??={food:0,hunger:0,mood:65,delivered:{}};game.street.food++;window.Game.save();});
  }).catch(error=>toast(error.message)).finally(()=>{if(activeTab==='tasks')renderTasks();});
});
// 保存選單與待辦更新。
document.addEventListener('change',function(event){const el=event.target;if(!el.dataset.task)return;const id=el.dataset.task,owner=storeUserId(el.value);void runSetup(async()=>{await writeTask(id,{assignee_id:owner});state.error='';});});
// 重設尚未準備的個人測驗，保留全班共用資料。
document.querySelector('#reset').addEventListener('click',function(){
  if(!flow.member || flow.classroom.status!=='collecting' || flow.member.ready){toast('準備或分組後不能重設班級進度');return;}
  void runFlow(async()=>{clearTimeout(answerTimer);await quizQueue;
    await Store.update('class_members',flow.member.id,{answers:[],roles:[],primary_role:null,ready:false});
    state=initialState();save();resetTaskEditor();navigate('quiz');toast('已重設個人測驗');});
});
// 金幣獎勵統一由遊戲核心通知。
window.addEventListener('ga:game-error',event=>toast(event.detail.message+'；獎勵尚未領取時會在重新整理後重試'));
window.addEventListener('ga:reward',function(event) {
  const {type,amount} = event.detail;
  const reasons = {finishAvatar:'完成捏人',chatFirstMessage:'第一次跟組員聊天',todoChecked:'完成待辦 · +1 飼料',taskDelivered:'交付任務',stageHandoff:'階段交接'};
  if (!amount || !reasons[type]) return;
  toast(`+${amount} 金幣：${reasons[type]}`);
  const coins = document.querySelector('[data-coins]');
  if (coins) {
    let start;
    requestAnimationFrame(function bounce(now) {
      start ??= now;
      const elapsed = Math.min(1,(now-start)/250);
      coins.style.transform = `translateY(${-Math.round(Math.sin(elapsed*Math.PI)*4)}px)`;
      if (elapsed<1 && coins.isConnected) requestAnimationFrame(bounce);
    });
  }
});
// 從 Google 返回上一頁時，恢復可重試的登入按鈕。
window.addEventListener('pageshow',event=>{
  if(event.persisted&&flow.redirecting){flow.redirecting=false;flow.busy=false;sessionStorage.removeItem('ga_google_pending');render();}
});
// 隨網址更新目前分頁。
window.addEventListener('hashchange',function(){clearTimeout(answerTimer);render();});
// 手機切到別的 App 或螢幕關掉時，即時連線會斷，回來後重新讀一次班級，才不會漏掉老師按的分組。
function catchUpClass(){if(flow.user&&flow.classroom&&document.visibilityState==='visible')scheduleClassRefresh();}
document.addEventListener('visibilitychange',catchUpClass);
window.addEventListener('focus',catchUpClass);
window.addEventListener('online',catchUpClass);
window.addEventListener('pageshow',event=>{if(event.persisted)catchUpClass();});
// 停在「等待分組」或「正在分組」時每 5 秒補查一次，即時通知漏掉也能自己跳到分組結果。
setInterval(()=>{const c=flow.classroom;if(!flow.loaded||!c||document.visibilityState!=='visible')return;
  if(c.status==='grouping'||(c.status==='collecting'&&(isTeacher()||flow.member?.ready)))catchUpClass();},5000);
render();
void restoreFlow().catch(error=>{flow.loaded=true;showFlowError(error);});
