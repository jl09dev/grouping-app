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
    const id = index < 0 ? 'role-'+canvas.dataset.portrait : group[index].id;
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
    const saved = JSON.parse(localStorage.getItem('ga_state') || '{}');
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
let state=readState(), answerTimer, toastTimer;
let taskDraft=null, taskErrors={}, restoringTasks=false;
// 保存目前資料。
function save(){try{localStorage.setItem('ga_state',JSON.stringify(state));}catch{toast('瀏覽器無法保存資料');}}
// 顯示兩秒提示。
function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,2000);}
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
function renderQuiz(){const el=document.querySelector('#quiz');if(state.result){const {scores,myRoles}=state.result;el.innerHTML='<h2>你的團隊角色</h2>'+myRoles.map((id,i)=>{const r=role(id);return `<article class="card">${rolePortrait(id,i===0?120:56,r.name.slice(-1))}<small>${i===0?'主要角色':'次要角色'}</small><div class="${i===0?'role-name':''}">${r.name}</div><small>${r.en}</small><p>${r.desc}</p><p class="muted">提醒：${r.watchOut}</p></article>`;}).join('')+`<p>你屬於：${categories[role(myRoles[0]).category]}</p><div class="card"><h2>9 種角色分數</h2>${roles.slice().sort((a,b)=>scores[b.id]-scores[a.id]||roles.indexOf(a)-roles.indexOf(b)).map(r=>`<div class="score"><span>${r.name}</span><div class="bar ${myRoles.includes(r.id)?'':'other'}"><span style="width:${scores[r.id]/4*100}%"></span></div><span>${scores[r.id]}</span></div>`).join('')}</div><div class="stack">${button('重新作答','restart','btn-secondary')}${button('加入班級分組','go-group')}</div>`;return;}
if(!state.quizStarted){el.innerHTML=`<div class="card"><h2>團隊角色測驗</h2><p>12 題情境題，約 3 分鐘。沒有對錯，選最像你的做法。</p><p class="muted">角色分類參考 Belbin 團隊角色理論</p></div>${button('開始測驗','start')}`;return;}
const n=state.question,q=questions[n];el.innerHTML=`${n>0?button(icon('back')+' 上一題','previous','btn-ghost'):''}<p class="muted">第 ${n+1} 題，共 ${questions.length} 題</p><div class="progress"><span style="width:${(n+1)/questions.length*100}%"></span></div><h2>${esc(q.text)}</h2><div class="stack">${q.options.map((o,i)=>`<button class="option ${state.answers[n]===i?'selected':''}" data-answer="${i}" aria-pressed="${state.answers[n]===i}">${esc(o.text)}</button>`).join('')}</div>`;}
// ===== 分組 =====
// 按不同主角色種子與補缺分數進行確定性分組。
function formGroups(input,groupSize){if(!input.length)return [];const count=Math.max(1,Math.floor(input.length/groupSize));const capacities=Array.from({length:count},(_,i)=>groupSize+Math.floor((input.length-count*groupSize)/count)+(i<(input.length-count*groupSize)%count?1:0));const remaining=input.slice().sort(compareIds),groups=Array.from({length:count},()=>[]),seedRoles=new Set();groups.forEach(g=>{const seed=remaining.find(s=>!seedRoles.has(s.roles[0]))||remaining[0];g.push(seed);seedRoles.add(seed.roles[0]);remaining.splice(remaining.indexOf(seed),1);});while(remaining.length){groups.forEach((g,i)=>{if(g.length>=capacities[i]||!remaining.length)return;const coverage=new Set(g.flatMap(s=>s.roles)),types=new Set([...coverage].map(id=>role(id).category));
// 計算候選學生相對於目前組別的補缺分數。
const points=s=>s.roles.reduce((sum,id)=>sum+(coverage.has(id)?-2:10)+(types.has(role(id).category)?0:5),0);remaining.sort((a,b)=>points(b)-points(a)||compareIds(a,b));g.push(remaining.shift());});}return groups;}
// 計算組別角色及類型涵蓋。
function coverage(group){const ids=new Set(group.flatMap(m=>m.roles));return {roles:ids.size,types:new Set([...ids].map(id=>role(id).category))};}
// 產生同組原因。
function explanation(group){const c=coverage(group);return group.map(m=>`${m.name}負責${role(m.roles[0]).short}，`).join('')+`合起來涵蓋 ${c.roles} 種角色、${c.types.size} 種類型。`+(c.types.size<3?`這組比較少${Object.keys(categories).filter(k=>!c.types.has(k)).map(k=>categories[k]).join('、')}，分工時要特別注意。`:'');}
// 顯示老師設定與分組結果。
function renderGroup(){const el=document.querySelector('#group');if(!state.result){el.innerHTML=empty('先完成測驗，才能加入分組','去做測驗','quiz','people');return;}const group=members(),c=coverage(group),recommended=c.roles>=6?'vertical':'parallel',method=state.method||recommended;el.innerHTML=`<div class="card"><div class="row"><h2>老師端：開班設定</h2><span class="tag">示範</span></div><p>全班 ${students.length+1} 人（含你）</p><label>每組人數<select id="group-size">${[4,5,6].map(n=>`<option ${state.groupSize===n?'selected':''}>${n}</option>`).join('')}</select></label><div class="section-gap">${button(state.groups.length?'重新分組':'一鍵分組','form')}</div></div>`;
if(!group.length)return;el.innerHTML+=`<article class="card"><small>我的組別</small><h2>第 ${state.groups.indexOf(group)+1} 組</h2>${group.map(m=>`<div class="member">${rolePortrait(m.roles[0],40,m.name.slice(-1),m.id==='me'?'avatar me':'avatar')}<div><strong>${esc(m.name)}</strong><div>${tags(m.roles)}</div></div></div>`).join('')}<p class="section-gap">角色涵蓋 ${c.roles} / 9・類型涵蓋 ${c.types.size} / 3</p><h3>為什麼你們同一組？</h3><p>${explanation(group)}</p><h3>推薦的分工方式</h3><div class="row">${['vertical','parallel'].map(k=>button((k==='vertical'?'垂直分工':'平行分工')+(recommended===k?' <span class="tag">推薦</span>':''),'method-'+k,'btn-secondary '+(method===k?'selected':''))).join('')}</div><p class="section-gap">${method==='vertical'?'你們的角色差異大，適合依流程分段，每段交給最擅長的人。':'你們的角色比較相近，適合每人負責一塊、同時進行，最後再整合。'}</p></article><h2 class="section-gap">所有組別</h2>${state.groups.map((g,i)=>{const cv=coverage(g);return `<div class="card"><h3>第 ${i+1} 組・${g.length} 人</h3><p>${g.map(m=>m.name).join('、')}</p><small>角色涵蓋 ${cv.roles} / 9・類型涵蓋 ${cv.types.size} / 3</small></div>`;}).join('')}${button('開始組隊','go-avatar')}`;}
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
  const ownTasks = state.teamTasks.filter(t => t.stage === state.currentStage && state.assignments[t.id] === 'me');
  const items = ownTasks.map(task => ({task, steps:task.steps}));
  if (!items.length) items.push({task:null, steps:stageGuides[state.currentStage].helperSteps});

  let total = 0;
  const checked = state.checks[state.currentStage] || [];
  const groups = items.map(({task,steps}) => ({
    task,
    steps:steps.map(text => {
      const index = total++;
      return {index,text,checked:checked[index] === true};
    })
  }));
  const completed = groups.reduce((count, group) => count + group.steps.filter(step => step.checked).length, 0);
  return {groups,total,completed};
}
// 依任務順序列出當階段的負責人。
function stageOwners(stageId, group) {
  const owners = new Set(state.teamTasks.filter(t => t.stage === stageId).map(t => state.assignments[t.id]));
  return [...owners].map(id => group.find(m => m.id === id)?.name).filter(Boolean).join('、');
}
// 按相關角色與目前負擔逐個指派任務。
function suggest(){const group=members(),assigned={},loads=Object.fromEntries(group.map(m=>[m.id,0]));state.teamTasks.forEach(t=>{const fit=group.filter(m=>m.roles.some(id=>t.fitRoles.includes(id)));const pool=(fit.length?fit:group).slice().sort((a,b)=>loads[a.id]-loads[b.id]||compareIds(a,b));assigned[t.id]=pool[0].id;loads[pool[0].id]+=t.effort;});state.assignments=assigned;state.error='';save();render();}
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
  return `<article class="card"><div class="task-top">
    <h3>${esc(task.name)}${task.customized ? ' <span class="tag">已自訂</span>' : ''}</h3>
    <span class="effort" aria-label="工作量 ${task.effort}">${'●'.repeat(task.effort)}</span>
    ${button('編輯','task-edit-'+task.id,'btn-ghost')}
    </div><p class="muted">適合：${task.fitRoles.map(id => `<span class="tag role-chip">${rolePortrait(id,24,role(id).name.slice(-1))} ${role(id).name}</span>`).join('')} → ${fits.map(m => m.name).join('、') || '組內暫無符合角色'}</p>
    <label>認領任務<select data-task="${task.id}"><option value="">未認領</option>${group.map(m => `<option value="${m.id}" ${state.assignments[task.id] === m.id ? 'selected' : ''}>${m.name}</option>`).join('')}</select></label></article>`;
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
function commitTaskDraft() {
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
  const task = {id,stage,name,effort,fitRoles,steps};
  if (existing) {
    const changed = existing.stage !== stage || existing.name !== name || existing.effort !== effort ||
      JSON.stringify(existing.steps) !== JSON.stringify(steps) ||
      existing.fitRoles.length !== fitRoles.length || fitRoles.some(roleId => !existing.fitRoles.includes(roleId));
    if (changed) state.teamTasks[state.teamTasks.indexOf(existing)] = {...task,customized:true};
  } else {
    let index = 1;
    while (state.teamTasks.some(item => item.id === `custom-${index}`)) index++;
    state.teamTasks.push({...task,id:`custom-${index}`,customized:true});
  }
  state.error = '';
  resetTaskEditor();
  save();
}
// 套用任務編輯、刪除、恢復或編輯欄位的按鈕操作。
function handleTaskAction(action) {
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
    state.teamTasks = copyTaskTemplate();
    state.assignments = {};
    state.error = '';
    resetTaskEditor();
    save();
  } else if (taskDraft) {
    if (action === 'task-save') commitTaskDraft();
    else if (action === 'task-cancel') resetTaskEditor();
    else if (action === 'task-delete') {
      if (taskDraft.id !== null) {
        state.teamTasks = state.teamTasks.filter(task => task.id !== taskDraft.id);
        delete state.assignments[taskDraft.id];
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
let street;
// 保存相同的待辦勾選，供街道和舊存檔共用。
function setStreetCheck(index,checked) {
  const stage = state.currentStage;
  if (!state.checks[stage]) state.checks[stage] = [];
  state.checks[stage][index] = checked;
  save();
}
// 完成交接後保存進入的階段。
function setStreetStage(stage) {
  state.currentStage = stage;
  state.checks = {};
  state.uploaded = false;
  state.meetingDone = false;
  state.error = '';
  save();
}
// 啟動街道或更新其任務編輯面板。
function renderTasks() {
  const el = document.querySelector('#tasks'), group = members();
  if (activeTab !== 'tasks' || !group.length) {
    if (street) {
      street.unmount();
      street = null;
    }
    if (activeTab === 'tasks') el.innerHTML = empty('分組完成後，就能開始分工','去分組','group','list');
    return;
  }
  if (!state.teamTasks) {
    state.teamTasks = copyTaskTemplate();
    save();
  }
  if (!street) {
    street = window.mountStreet(el,{
      state: () => ({stage:state.currentStage, step:state.step, meetingDone:state.meetingDone, members:members(), role:role(state.result.myRoles[0]).name,
        tasks:state.teamTasks, assignments:state.assignments}),
      setup: () => taskSetup(members()),
      guide: stageGuide,
      meeting: () => { state.meetingDone=true;save(); },
      assignments: () => {
        const index=state.currentStage===null?stages.length:stages.findIndex(item=>item.id===state.currentStage);
        return state.teamTasks.map(task=>{
          const owner=members().find(m=>m.id===state.assignments[task.id]);
          const stage=stages.findIndex(item=>item.id===task.stage);
          return {name:task.name,owner:owner?.name,mine:owner?.id==='me',status:stage<index?'已完成':stage===index?'進行中':'未開始'};
        });
      },
      check: setStreetCheck,
      setStage: setStreetStage,
      paint: paintPortraits,
      toast,
      esc
    });
  } else street.refresh();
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
    closeAvatarEditor = window.mountAvatarEditor(editor, () => navigate('tasks'));
  }
}
let closeChat;
// 只在聊天分頁掛載聊天室，離開時停止動畫。
function renderChat(tab) {
  const el = document.querySelector('#chat');
  if (tab !== 'chat') {
    if (closeChat) closeChat();
    closeChat = null;
    return;
  }
  const group = members();
  if (!group.length) {
    el.innerHTML = empty('分組完成後，就能跟組員聊天','去分組','group','people');
  } else if (!closeChat) {
    el.dataset.groupNumber = state.groups.indexOf(group)+1;
    closeChat = window.mountChat(el,group);
  }
}
// 更新四個分頁及導覽狀態。
function render() {
  const requested = location.hash.slice(1);
  const tabs = [['quiz','測驗','user'],['group','分組','people'],['chat','聊天','chat'],['tasks','分工','list']];
  const hasGroup = members().length>0;
  const avatar = hasGroup && (requested==='avatar' || (requested==='tasks' && !window.Game.get().avatarDone));
  const tab = avatar?'avatar':tabs.some(([id])=>id===requested)?requested:requested==='avatar'?'group':'quiz';
  const current = avatar?'tasks':tab;
  activeTab = tab;
  tabs.forEach(([id]) => document.getElementById(id).hidden=id!==tab);
  document.querySelector('#step').textContent = `步驟 ${tabs.findIndex(([id])=>id===current)+1} / 4`;
  document.querySelector('#title').textContent = {quiz:'團隊角色測驗',group:'互補分組',chat:'組員聊天',tasks:'分組小鎮街道',avatar:'捏你的小人'}[tab];
  document.querySelector('nav').innerHTML = tabs.map(([id,label,symbol]) => `<a href="#${id}" class="${id===current?'active':''}" ${id===current?'aria-current="page"':''}>${icon(symbol)}<span>${label}</span></a>`).join('');
  renderQuiz();
  renderGroup();
  renderAvatar(tab);
  renderChat(tab);
  renderTasks();
  paintPortraits();
}
// 處理按鈕與測驗作答。
document.addEventListener('click',function(event){const answer=event.target.closest('[data-answer]');if(answer){clearTimeout(answerTimer);const n=state.question;state.answers[n]=Number(answer.dataset.answer);save();renderQuiz();answerTimer=setTimeout(()=>{if(n===questions.length-1){state.result=scoreQuiz(state.answers);}else state.question=n+1;save();render();},300);return;}const action=event.target.closest('[data-action]')?.dataset.action;if(!action)return;clearTimeout(answerTimer);if(action.startsWith('go-')){navigate(action.slice(3));return;}if(action==='start'||action==='restart'){state.answers=[];state.result=null;state.quizStarted=true;state.question=0;state.groups=[];state.method=null;clearTasks();}else if(action==='previous'){state.question=Math.max(0,state.question-1);}else if(action==='form'){state.groups=formGroups([...students,{id:'me',name:'你',roles:state.result.myRoles}],state.groupSize);state.method=null;clearTasks();}else if(action.startsWith('method-')){state.method=action.slice(7);}else if(action.startsWith('task-')){handleTaskAction(action);return;}else if(action==='suggest'){suggest();return;}else if(action==='project'){
  const issues = taskSetupIssues(state.teamTasks);
  const group = members();
  const missing = state.teamTasks.filter(task => !group.some(m => m.id === state.assignments[task.id])).length;
  if (missing) issues.push(`還有 ${missing} 個任務沒人認領`);
  if (taskDraft) issues.push('請先儲存或取消目前的任務');
  state.error = issues.join('、');
  if (!issues.length) {
    resetTaskEditor();
    state.step = 'B';
    window.scrollTo(0,0);
  }
}save();render();});
// 保存選單與待辦更新。
document.addEventListener('change',function(event){const el=event.target;if(el.id==='group-size')state.groupSize=Number(el.value);if(el.dataset.task){state.assignments[el.dataset.task]=el.value;state.error='';}save();render();});
// 重設本示範保存的全部資料。
document.querySelector('#reset').addEventListener('click',function(){clearTimeout(answerTimer);if(street){street.unmount();street=null;}try{Object.keys(localStorage).filter(k=>k.startsWith('ga_')).forEach(k=>localStorage.removeItem(k));}catch{}state=initialState();window.Game.reset();resetTaskEditor();navigate('quiz');toast('已重設 demo');});
// 金幣獎勵統一由遊戲核心通知。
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
// 隨網址更新目前分頁。
window.addEventListener('hashchange',function(){clearTimeout(answerTimer);render();});
render();


