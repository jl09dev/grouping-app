// 在 repo 根目錄執行 node docs/tests/unit.mjs（只使用 Node 內建模組）。
import vm from 'node:vm';
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const context=vm.createContext({crypto,setInterval(){},window:{},document:{addEventListener(){},querySelector(){return {addEventListener(){}};}}});
context.window.addEventListener=()=>{};
for(const file of readdirSync('data').filter(f=>f.endsWith('.js'))) vm.runInContext(readFileSync('data/'+file,'utf8'),context);
const source=readFileSync('app.js','utf8');
const boot=source.lastIndexOf('\nrender();');
assert(boot>0,'找不到啟動位置');
vm.runInContext(source.slice(0,boot),context);
const {formGroups,scoreQuiz,checkAssignments,window:w}=context;
const ids=w.STUDENTS.map(s=>s.id).sort();
for(const count of [3,4]){
  const expected=formGroups(w.STUDENTS,5,count);
  for(let i=0;i<20;i++){
    const groups=formGroups(w.STUDENTS,5,count);
    assert.deepEqual(groups,expected);
    assert.equal(groups.length,count);
    assert.deepEqual(groups.flat().map(s=>s.id).sort(),ids);
    assert.deepEqual(Array.from(groups,g=>g.length),count===3?[7,7,6]:[5,5,5,5]);
  }
}
console.log('U1 通過');
for(const answers of [[],w.QUESTIONS.map(()=>0),w.QUESTIONS.map((q,i)=>i%q.options.length)]){
  const totals=w.ROLES.map(r=>[r.id,w.QUESTIONS.filter((q,i)=>q.options[answers[i]]?.role===r.id).length]);
  const result=scoreQuiz(answers);
  assert.deepEqual({...result.scores},Object.fromEntries(totals));
  totals.sort((a,b)=>b[1]-a[1]);
  assert.deepEqual(Array.from(result.myRoles),Array.from(totals.slice(0,totals[2][1]>=2?3:2),e=>e[0]));
}
console.log('U2 通過');
const member=w.STUDENTS[0];
const tasks=w.STAGES.map(s=>({id:s.id,name:s.name,stage:s.id,fitRoles:member.roles,effort:1,steps:['測試']}));
assert(checkAssignments(tasks,Object.fromEntries(tasks.map(t=>[t.id,member.id])),[member]).every(m=>m.ok));
const missing=checkAssignments(tasks,{},[member]);
assert(missing.some(m=>!m.ok&&m.text.includes('個任務沒人認領')));
assert(missing.some(m=>!m.ok&&m.text.includes('還沒有認領任務')));
console.log('U3 通過');
