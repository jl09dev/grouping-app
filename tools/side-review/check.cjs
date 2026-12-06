// 可重複執行的像素不變量檢查；不以肉眼判斷取代色票與動畫檢查。
const {api,roles,loadAvatar,root}=require('./render.cjs'),assert=require('node:assert/strict'),cp=require('node:child_process');
let checks=0;
function same(a,b){return Buffer.from(a.data).equals(Buffer.from(b.data));}
function colorSet(canvas){const set=new Set();for(let i=0;i<canvas.data.length;i+=4)if(canvas.data[i+3])set.add(Array.from(canvas.data.slice(i,i+3)).join(','));return set;}
const results=[];
for(const role of roles){
 const avatar=api.rolePreset(role),s=api.generatedSide(avatar);
 for(let f=0;f<5;f++){const l=s.left[f],r=s.right[f];for(let y=0;y<128;y++)for(let x=0;x<128;x++)for(let c=0;c<4;c++)assert.equal(l.data[(y*128+x)*4+c],r.data[(y*128+127-x)*4+c],role+' mirror');checks++;}
 assert.equal(new Set(s.left.slice(1).map(c=>Buffer.from(c.data).toString('base64'))).size,4,role+' four distinct walk frames');checks++;
 if(role!=='SH'){
  const allowed=colorSet(api.decodeLayer(api.rolePortraits[role].pixels));
  for(const sprite of s.left){for(const color of colorSet(sprite))assert(allowed.has(color),role+' foreign color '+color);checks++;}
  for(const sprite of s.left.slice(1)){assert(Buffer.from(sprite.data.slice(0,92*512)).equals(Buffer.from(s.left[0].data.slice(0,92*512))),role+' upper body moved');checks++;}
  for(const sprite of s.left){for(let y=1;y<127;y++)for(let x=1;x<127;x++){const i=y*128+x;if(!sprite.data[i*4+3])continue;const neighbors=[-129,-128,-127,-1,1,127,128,129];assert(neighbors.some(n=>sprite.data[(i+n)*4+3]),role+' isolated pixel '+x+','+y);}checks++;}
  const hair=api.generatedSide({...avatar,hairColor:'blue'}),cloth=api.generatedSide({...avatar,outfitColor:'mint'});
  assert(!same(s.left[0],hair.left[0]),role+' hair color unchanged');assert(!same(s.left[0],cloth.left[0]),role+' clothing color unchanged');checks+=2;
  assert.strictEqual(api.generatedSide(avatar),s,role+' cache');checks++;
  const custom={...avatar,preset:undefined,skin:'skin-1',hair:'hair-short',hairColor:'',outfit:'outfit-tee',outfitColor:''};
  for(const outfit of ['outfit-suit','outfit-lab','outfit-hoodie']){
   const outfitSide=api.generatedSide({...custom,outfit,outfitColor:'sky'});
   assert(outfitSide.left.every(c=>c.data.some((v,i)=>i%4===3&&v===255)),role+' outfit '+outfit);checks++;
  }
  for(const hairStyle of ['hair-long','hair-bun','hair-spiky']){
   const hairSide=api.generatedSide({...custom,hair:hairStyle,hairColor:'pink'});
   assert(hairSide.left.every(c=>c.data.some((v,i)=>i%4===3&&v===255)),role+' hairstyle '+hairStyle);checks++;
  }
 }
 results.push(role+': OK');
}
// 比對修改前 main 的 A 原稿，確認形塑者側面／四格與正面原始素材未變。
const before=loadAvatar(cp.execFileSync('git',['show','4f0aa31:game/avatar.js'],{cwd:root,encoding:'utf8',maxBuffer:5e6}));
assert(same(api.getShaperSide(),before.getShaperSide()));checks++;
api.getShaperWalk().forEach((c,i)=>{assert(same(c,before.getShaperWalk()[i]));checks++;});
for(const role of roles){assert.equal(api.rolePortraits[role].pixels,before.rolePortraits[role].pixels);checks++;}
console.log(results.join('\n')+'\n'+checks+' checks passed (pixel comparisons inside each check).');
