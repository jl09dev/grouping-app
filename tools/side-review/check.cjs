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
  const art=api.roleSideArt[role],hairMask=new Uint8Array(16384),hairTones=new Set();
  for(const layer of art.layers.filter(l=>l.slot==='hair')){
   const c=api.decodeLayer(layer.pixels);for(let i=0;i<16384;i++)if(c.data[i*4+3]){hairMask[i]=1;hairTones.add(Array.from(c.data.slice(i*4,i*4+3)).join(','));}
  }
  let hairTop=128;for(let i=0;i<16384;i++)if(hairMask[i])hairTop=Math.min(hairTop,Math.floor(i/128));
  assert(29-hairTop>=Math.ceil(8*.8),role+' insufficient top hair volume');checks++;
  assert(hairTones.size>=4,role+' fewer than four hair tones');checks++;
  const scalp=new Set();for(const layer of art.layers.filter(l=>l.slot==='skin')){
   const c=api.decodeLayer(layer.pixels);for(let y=0;y<=66;y++)for(let x=0;x<128;x++)if(c.data[(y*128+x)*4+3])scalp.add(y*128+x);
  }
  const xs=[...scalp].map(i=>i%128),ys=[...scalp].map(i=>Math.floor(i/128));
  assert.equal(Math.max(...xs)-Math.min(...xs)+1,38,role+' scalp width');
  assert.equal(Math.max(...ys)-Math.min(...ys)+1,38,role+' scalp height');checks+=2;
  art.legs.forEach((encoded,f)=>{
   const c=api.decodeLayer(encoded.pixels),ref=f===0?api.getShaperSide():api.getShaperWalk()[f-1];
   for(let y=92;y<128;y++)for(let x=0;x<128;x++)assert.equal(Boolean(c.data[(y*128+x)*4+3]),Boolean(ref.data[(y*128+x)*4+3]),role+' SH leg geometry frame '+f);
   checks++;
  });
  for(const c of s.left){
   for(let i=129;i<16255;i++)if(c.data[i*4+3]&&[-128,-1,1,128].some(n=>!c.data[(i+n)*4+3]))assert((c.data[i*4]*3+c.data[i*4+1]*6+c.data[i*4+2])/10<85,role+' pale exterior contour at '+i);
   checks++;
  }
  // 一像素暗色內縫在上臂與身體交界，袖口下方仍可見膚色。
  const p=s.left[0].data,seam=(77*128+61)*4;
  assert((p[seam]*3+p[seam+1]*6+p[seam+2])/10<85,role+' missing sleeve seam');checks++;
  let hand=0;for(let y=88;y<=92;y++)for(let x=63;x<=69;x++){
   const i=(y*128+x)*4,[r,g,b,a]=p.slice(i,i+4);if(a&&r>160&&g>100&&r-g>15&&g-b>7)hand++;
  }
  assert(hand>=3,role+' hand hidden below cuff');checks++;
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
const happy=api.generatedSide(api.rolePreset('CO')).left[0].data;
let teeth=0;for(let y=59;y<=64;y++)for(let x=50;x<=57;x++){const i=(y*128+x)*4;if(happy[i]>220&&happy[i+1]>190&&happy[i+2]>170)teeth++;}
assert(teeth>=4,'CO should have a visible open smile');checks++;
// 比對修改前 main 的 A 原稿，確認形塑者側面／四格與正面原始素材未變。
const before=loadAvatar(cp.execFileSync('git',['show','4f0aa31:game/avatar.js'],{cwd:root,encoding:'utf8',maxBuffer:5e6}));
assert(same(api.getShaperSide(),before.getShaperSide()));checks++;
api.getShaperWalk().forEach((c,i)=>{assert(same(c,before.getShaperWalk()[i]));checks++;});
for(const role of roles){assert.equal(api.rolePortraits[role].pixels,before.rolePortraits[role].pixels);checks++;}
console.log(results.join('\n')+'\n'+checks+' checks passed (pixel comparisons inside each check).');
