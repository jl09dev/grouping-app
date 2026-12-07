// 八個角色各自的側面稿；座標是 128×128 整數像素，不使用共用髮型模板。
// 執行 node tools/side-review/design.cjs <1|2|3|4|5|6>，更新 avatar.js 的可替換 RLE 圖層。
const {api,Canvas,png,root}=require('./render.cjs'),fs=require('node:fs'),path=require('node:path');
const round=Number(process.argv[2]||1);
const designs={
 IMP:{hair:[[49,31],[46,29],[52,28],[55,25],[65,24],[75,26],[81,30],[84,36],[84,44],[81,51],[77,55],[75,46],[72,40],[67,36],[60,36],[54,40],[50,44],[47,42],[49,37],[44,36]],shade:[[72,28],[80,32],[83,40],[80,49],[77,52],[75,43],[68,35]],shine:[[49,32],[56,29],[64,28],[70,30],[60,31],[54,34],[49,36]],cloth:'vest'},
 CF:{hair:[[47,30],[51,24],[59,22],[69,22],[77,25],[82,30],[84,36],[88,40],[84,41],[87,47],[84,47],[87,53],[83,53],[85,59],[81,59],[84,64],[79,64],[81,69],[75,70],[72,66],[73,60],[76,54],[75,45],[71,38],[66,34],[62,38],[58,43],[53,44],[54,38],[49,42],[44,42],[48,37],[43,37]],shade:[[72,27],[79,30],[81,39],[80,48],[82,55],[78,61],[79,66],[75,67],[75,58],[77,51],[74,41],[69,34]],shine:[[49,31],[54,27],[62,25],[68,26],[65,29],[58,30],[54,35],[48,38]],cloth:'blouse'},
 PL:{hair:[[49,34],[53,29],[61,27],[71,28],[78,32],[82,39],[83,53],[86,67],[85,80],[88,87],[86,94],[80,95],[77,90],[73,94],[71,88],[74,78],[74,65],[75,52],[73,40],[65,37],[60,39],[55,43],[49,42]],shade:[[77,34],[80,40],[80,56],[83,69],[81,82],[85,91],[81,93],[77,86],[78,73],[77,57],[77,43]],shine:[[53,34],[59,31],[65,30],[68,32],[60,34],[55,38],[51,39]],cloth:'dress'},
 ME:{hair:[[49,29],[58,25],[70,25],[78,29],[81,35],[81,47],[83,57],[81,63],[75,62],[74,55],[75,43],[69,36],[64,35],[61,43],[57,40],[54,35],[51,40],[48,39]],shade:[[76,31],[79,36],[78,46],[81,58],[78,61],[76,55],[77,41]],shine:[[51,31],[58,28],[65,28],[69,30],[60,31],[55,33]],cloth:'uniform'},
 SP:{hair:[[49,30],[56,25],[65,22],[72,25],[79,29],[83,35],[83,44],[81,52],[78,58],[74,57],[73,47],[70,38],[66,34],[61,40],[57,45],[52,48],[48,48],[48,43],[44,47],[45,37]],shade:[[71,27],[78,31],[81,37],[80,47],[77,54],[75,53],[75,41],[70,35]],shine:[[49,33],[56,28],[64,26],[67,28],[59,31],[54,36],[49,41]],cloth:'coat'},
 CO:{hair:[[48,34],[45,34],[50,30],[45,29],[52,27],[54,24],[60,23],[57,19],[65,22],[68,26],[73,26],[78,29],[82,33],[87,35],[83,37],[88,41],[84,42],[87,47],[82,47],[84,52],[80,53],[80,59],[76,62],[74,55],[74,45],[69,38],[66,34],[63,42],[59,44],[57,39],[54,36],[51,41],[47,44],[47,39],[43,40]],shade:[[73,29],[80,34],[81,40],[80,48],[78,55],[76,57],[76,44],[71,36]],shine:[[49,33],[56,28],[62,27],[66,29],[59,31],[54,34],[49,36]],cloth:'overalls'},
 TW:{hair:[[48,31],[54,25],[62,22],[70,23],[77,27],[81,33],[82,42],[81,52],[77,60],[73,62],[72,55],[74,45],[71,38],[66,33],[63,37],[59,41],[57,36],[53,41],[48,45],[45,44],[46,37]],shade:[[73,27],[79,33],[80,42],[78,53],[74,58],[75,46],[73,36]],shine:[[50,32],[56,27],[63,25],[68,27],[61,29],[56,34],[49,39]],cloth:'pinkdress'},
 RI:{hair:[[46,30],[48,25],[53,25],[53,21],[59,19],[62,15],[68,17],[70,21],[76,21],[81,25],[84,29],[84,33],[88,36],[88,41],[86,44],[89,48],[85,52],[85,57],[81,61],[76,62],[74,58],[77,53],[75,47],[75,40],[70,35],[66,32],[64,36],[59,38],[57,43],[53,44],[50,49],[45,47],[47,43],[43,40],[46,36],[43,34]],shade:[[77,25],[82,30],[82,36],[86,39],[84,44],[86,48],[81,52],[82,57],[77,59],[79,52],[77,46],[78,38],[73,31]],shine:[[48,30],[53,27],[56,23],[61,23],[63,19],[66,20],[65,25],[61,28],[56,29],[53,34],[48,36]],cloth:'hawaiian'}
};
// 第二輪：後髮由尖刺改成寬而連續的波浪，灰髮增加蓬鬆的側分髮束。
if(round>=2){
 designs.IMP.hair=[[49,31],[46,30],[49,28],[54,28],[56,25],[62,24],[68,25],[73,27],[78,28],[82,32],[84,37],[84,44],[81,51],[77,55],[75,46],[72,40],[67,36],[60,36],[56,39],[52,42],[48,42],[50,38],[46,37],[44,35],[48,34]];
 designs.CF.hair=[[47,30],[51,24],[59,22],[69,22],[77,25],[82,30],[84,36],[87,40],[85,43],[84,45],[86,49],[84,52],[82,53],[84,57],[83,60],[79,62],[80,66],[77,69],[73,68],[72,64],[75,58],[75,53],[76,49],[74,43],[71,38],[66,34],[62,38],[58,43],[53,44],[54,38],[49,42],[44,42],[48,37],[43,37]];
}
// 第三輪：捲髮改成較寬的圓弧階梯，前額捲與後腦捲分開，避免像金色尖帽。
if(round>=3){
 designs.RI.hair=[[47,31],[47,27],[50,25],[54,25],[54,22],[59,20],[62,17],[66,17],[69,21],[74,21],[79,24],[82,28],[82,32],[86,35],[87,39],[85,42],[85,45],[87,48],[86,51],[82,54],[82,58],[79,61],[75,60],[74,57],[77,53],[76,48],[75,43],[75,39],[70,35],[66,33],[63,37],[59,39],[57,43],[53,45],[50,48],[46,46],[47,42],[45,39],[46,35],[44,34]];
 designs.RI.shine=[[49,30],[53,27],[57,26],[60,23],[63,21],[66,22],[63,26],[60,28],[56,30],[53,34],[49,36]];
}
// 第四輪以 SH 的 49×46 頭框及 8px 頂髮量校正；每個角色仍保留自己的輪廓資料。
if(round>=4){
 const volumes={IMP:[1.22,-2,3],CF:[1.12,-2,1],PL:[1.22,-3,5],ME:[1.28,-2,3],SP:[1.12,-2,1],CO:[1.06,-3,0],TW:[1.24,-2,1],RI:[1.10,-2,0]};
 for(const [role,d]of Object.entries(designs)){
  const [scale,shift,rise]=volumes[role];
  const transform=([x,y])=>[Math.round(64+(x-64)*scale+shift),Math.round(y-rise*Math.max(0,(48-y)/27))];
  for(const key of ['hair','shade','shine'])d[key]=d[key].map(transform);
 }
}
// 第五輪：各自的瀏海與鬢髮資料補足前額覆蓋，不共用一張髮型。
if(round>=5){
 const fringes={
 IMP:[[41,34],[50,29],[63,28],[72,34],[74,43],[70,47],[66,43],[64,39],[59,40],[54,45],[50,46],[52,41],[47,43],[42,43],[45,39],[40,39]],
 CF:[[40,35],[50,27],[62,26],[73,31],[78,40],[76,46],[72,44],[68,39],[65,36],[61,40],[57,45],[52,47],[51,42],[47,46],[42,45],[46,40],[40,41]],
 PL:[[41,35],[49,29],[62,28],[72,32],[77,40],[75,48],[70,45],[67,39],[62,38],[58,42],[54,45],[49,45],[48,41],[44,43],[41,41]],
 ME:[[47,37],[60,34],[72,36],[77,43],[74,51],[70,48],[68,43],[63,46],[59,43],[56,39],[52,43],[48,43]],
 SP:[[42,36],[50,29],[62,26],[71,31],[76,39],[74,47],[71,50],[68,44],[66,38],[61,40],[57,44],[53,47],[48,48],[47,44],[43,47]],
 CO:[[40,35],[50,28],[62,26],[72,32],[77,41],[73,47],[69,43],[65,38],[62,45],[58,47],[55,41],[52,39],[48,44],[43,46],[43,41],[39,42]],
 TW:[[41,36],[50,28],[62,25],[73,30],[78,39],[75,47],[71,47],[67,39],[63,44],[60,42],[58,37],[55,44],[51,47],[46,47],[46,42],[42,44]],
 RI:[[40,36],[44,30],[52,28],[58,25],[66,27],[70,32],[72,37],[69,42],[65,45],[61,44],[60,40],[57,43],[53,48],[49,48],[47,45],[43,46],[43,42],[40,41]]};
 const temples={IMP:[[74,40],[80,43],[79,52],[73,56],[70,54],[71,49]],CF:[[77,43],[82,47],[80,56],[73,62],[70,59],[73,53]],PL:[[77,42],[82,47],[81,59],[74,65],[71,61],[75,53]],ME:[[73,42],[82,45],[81,58],[76,62],[71,57],[70,50]],SP:[[74,42],[80,45],[77,54],[72,58],[69,54],[71,49]],CO:[[74,42],[81,46],[79,54],[73,59],[70,54],[71,48]],TW:[[75,42],[82,46],[79,54],[73,59],[70,54],[71,49]],RI:[[75,40],[83,44],[80,51],[75,57],[70,58],[69,54],[74,49]]};
 for(const [role,d]of Object.entries(designs)){d.fringe=fringes[role];d.temple=temples[role];}
}
// 第六輪：依第五輪量測修正頂髮不足，鬢髮下緣以曲線圍住臉頰後側。
if(round>=6){
 designs.IMP.fringe=[[41,34],[50,29],[63,28],[72,34],[74,43],[70,47],[66,43],[64,39],[60,40],[58,44],[54,48],[50,49],[47,47],[48,42],[44,43],[40,39]];
 for(const key of ['hair','shade','shine'])designs.PL[key]=designs.PL[key].map(([x,y])=>[x,y<=32?y-1:y]);
 const inner={
 IMP:[[67,42],[75,44],[76,51],[72,56],[68,57],[65,54],[65,49]],
 CF:[[67,41],[76,43],[78,52],[73,58],[69,60],[65,56],[65,48]],
 PL:[[68,40],[78,44],[80,55],[74,62],[69,63],[65,58],[65,49]],
 ME:[[68,39],[78,42],[80,54],[75,60],[69,60],[65,55],[65,47]],
 SP:[[68,40],[77,44],[77,51],[73,56],[68,57],[65,54],[65,48]],
 CO:[[68,40],[77,43],[78,51],[74,57],[69,58],[65,54],[65,48]],
 TW:[[68,40],[78,44],[78,51],[73,57],[69,58],[65,54],[65,48]],
 RI:[[67,39],[77,43],[79,49],[75,55],[70,58],[65,55],[65,48]]};
 for(const [role,d]of Object.entries(designs))d.inner=inner[role];
}
// 固定輪廓內的三明度填色；外框取該部位原稿同色系深色，只有一像素。
function polygonMask(points){const mask=new Uint8Array(16384);for(let y=0;y<128;y++)for(let x=0;x<128;x++){let yes=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i],[c,d]=points[j];if((b>y+.5)!==(d>y+.5)&&x+.5<(c-a)*(y+.5-b)/(d-b)+a)yes=!yes;}if(yes)mask[y*128+x]=1;}return mask;}
// 瀏海與鬢髮屬於同一髮型的連續遮罩，交界不會多出深色接縫。
function hairMaskFor(d){
 const m=polygonMask(d.hair);if(round>=5)for(const points of [d.fringe,d.temple,...(d.inner?[d.inner]:[])]){const n=polygonMask(points);for(let i=0;i<16384;i++)m[i]|=n[i];}
 if(round>=6){
  // 聯集後若留下封閉的單像素小孔，會像頭髮破洞；只填封閉透明區，臉部開口仍相通。
  const seen=new Uint8Array(16384),queue=[0];seen[0]=1;
  for(let j=0;j<queue.length;j++)for(const n of [-128,-1,1,128]){const i=queue[j]+n;if(i>=0&&i<16384&&Math.abs(i%128-queue[j]%128)<=1&&!m[i]&&!seen[i]){seen[i]=1;queue.push(i);}}
  for(let i=0;i<16384;i++)if(!m[i]&&!seen[i])m[i]=1;
 }
 return m;
}
function decode(s){return api.decodeLayer(s);}
function colors(c){const m=new Map();for(let i=0;i<c.data.length;i+=4)if(c.data[i+3]){const key=Array.from(c.data.slice(i,i+3)).join(',');m.set(key,(m.get(key)||0)+1);}return [...m].map(([k,n])=>({rgb:k.split(',').map(Number),n}));}
function nearest(list,target){return list.reduce((a,b)=>distance(a.rgb,target)<distance(b.rgb,target)?a:b).rgb;}
function distance(a,b){return a.reduce((n,v,i)=>n+(v-b[i])**2,0);}
const result={};
for(const [role,d]of Object.entries(designs)){
 const front=decode(api.rolePortraits[role].pixels),allowed=colors(front),layers=[];
 const part=id=>api.wardrobeArt[role+'-'+id];
 const sourceColors=id=>{const p=part(id);return p?colors(decode(p.pixels)).map(c=>({...c,rgb:nearest(allowed,c.rgb)})):allowed;};
 const palette=(id,targets)=>targets.map(t=>nearest(sourceColors(id),t));
 const hair=palette('hair',role==='IMP'?[[192,178,183],[146,131,135],[98,80,85],[61,45,49]]:role==='CF'?[[184,117,193],[137,68,147],[91,38,104],[62,24,66]]:role==='PL'?[[149,179,99],[76,109,54],[42,72,31],[27,45,24]]:role==='ME'?[[79,86,139],[55,61,107],[41,45,82],[29,30,44]]:role==='SP'?[[202,153,115],[165,117,88],[139,94,71],[91,58,47]]:role==='CO'?[[255,160,56],[244,117,32],[208,75,30],[146,49,29]]:role==='TW'?[[255,192,211],[237,118,157],[198,74,118],[135,49,84]]:[[255,249,218],[255,240,195],[226,174,98],[159,102,53]]);
 if(round>=3&&role==='RI')hair[3]=nearest(allowed,[100,65,35]);
 const skin=palette('skin',[[255,220,197],[252,204,180],[222,165,136],[159,104,86]]);
 if(round>=4){
  // 四個可見髮色層次加外框；最深色取各自正面同色系，不能沿用粉色／金色的淺外框。
  const deep={IMP:[27,4,4],CF:[28,10,26],PL:[23,31,21],ME:[23,24,39],SP:[48,33,33],CO:[56,29,34],TW:[69,35,51],RI:[66,42,34]};
  hair.push(nearest(allowed,deep[role]));
  hair[3]=nearest(sourceColors('hair'),hair[2].map(c=>c*.72));
  skin.push(nearest(allowed,[38,24,27]));
  if(round>=6&&role==='RI'){
   const tones=[[255,240,195],[244,210,149],[226,174,98],[180,120,60],[66,42,34]];
   tones.forEach((t,i)=>hair[i]=nearest(allowed,t));
  }
 }

 let layer,paintKind='fixed';
 function begin(slot){layer={slot,canvas:new Canvas(),clothMask:new Canvas(),skinMask:new Canvas()};layers.push(layer);}
 function dot(x,y,c){layer.canvas.ctx.pixel(x,y,[...nearest(allowed,c),255]);if(layer.slot==='legs'){const i=(y*128+x)*4;layer.clothMask.data.fill(0,i,i+4);layer.skinMask.data.fill(0,i,i+4);if(paintKind==='cloth')layer.clothMask.ctx.pixel(x,y,[255,255,255,255]);if(paintKind==='skin')layer.skinMask.ctx.pixel(x,y,[255,255,255,255]);}}
 function rect(x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)dot(i,j,c);}
 function shape(points,pal,shadow,shine){const mask=points===d.hair?hairMaskFor(d):polygonMask(points);const dark=shadow?polygonMask(shadow):null,hi=shine?polygonMask(shine):null;for(let y=1;y<127;y++)for(let x=1;x<127;x++){const i=y*128+x;if(!mask[i])continue;const edge=!mask[i-1]||!mask[i+1]||!mask[i-128]||!mask[i+128];dot(x,y,edge?pal[pal.length-1]:hi?.[i]?pal[0]:dark?.[i]?pal[2]:pal[1]);}}
 function line(points,c){for(let i=1;i<points.length;i++){let[x,y]=points[i-1];const [a,b]=points[i],n=Math.max(Math.abs(a-x),Math.abs(b-y));for(let k=0;k<=n;k++)dot(Math.round(x+(a-x)*k/n),Math.round(y+(b-y)*k/n),c);}}
 const clothId=part('outer')?'outer':part('dress')?'dress':'top';
 const cloth=palette(clothId,role==='IMP'?[[123,108,118],[88,75,80],[73,64,69],[50,36,43]]:role==='CF'?[[242,216,244],[219,187,222],[175,140,187],[104,65,109]]:role==='PL'?[[253,241,214],[201,209,161],[148,162,109],[91,106,58]]:role==='ME'?[[198,206,240],[173,181,219],[120,133,182],[76,84,126]]:role==='SP'?[[255,249,251],[238,233,239],[212,203,215],[124,112,125]]:role==='CO'?[[255,250,254],[244,237,244],[201,189,206],[140,113,144]]:role==='TW'?[[247,189,209],[233,154,186],[214,128,162],[173,83,126]]:[[255,245,215],[247,237,206],[216,199,159],[138,116,77]]);
 const pants=palette(part('bottom')?'bottom':'dress',role==='CO'?[[255,136,41],[236,104,29],[195,70,32],[128,54,31]]:role==='TW'?[[226,89,135],[195,51,102],[169,39,88],[114,35,67]]:role==='RI'?[[243,188,73],[230,172,55],[200,140,38],[145,97,32]]:role==='SP'?[[207,181,143],[189,161,124],[152,120,83],[110,83,60]]:role==='CF'?[[122,114,170],[101,94,152],[68,59,107],[41,32,51]]:role==='ME'?[[70,76,124],[55,61,107],[41,45,82],[23,24,39]]:[[102,89,97],[75,63,68],[52,42,46],[41,25,27]]);
 const shoes=palette('shoes',role==='RI'?[[255,245,219],[224,164,58],[179,120,39],[139,90,39]]:role==='TW'?[[217,114,133],[159,62,85],[121,46,67],[84,41,55]]:role==='PL'?[[172,115,88],[130,81,60],[88,54,40],[62,42,34]]:role==='SP'?[[163,120,100],[120,83,70],[100,66,53],[80,54,43]]:role==='CO'?[[249,238,231],[186,173,187],[106,69,59],[79,51,46]]:role==='CF'?[[128,94,133],[98,70,105],[73,52,80],[51,38,62]]:[[119,125,169],[55,61,107],[41,45,82],[35,39,69]]);
 if(round>=5){cloth.push(nearest(sourceColors(clothId),[35,27,32]));pants.push(nearest(sourceColors(part('bottom')?'bottom':'dress'),[30,23,28]));shoes.push(nearest(sourceColors('shoes'),[35,25,29]));}
 begin('hair');
 if(role==='PL')shape([[74,41],[82,43],[84,62],[83,77],[87,87],[85,95],[79,94],[75,90],[73,94],[71,87],[75,76]],hair,[[80,49],[82,62],[80,79],[84,90],[81,93],[77,83]],[[76,49],[78,50],[79,77],[76,85],[75,77]]);
 if(role==='SP')shape([[78,57],[83,55],[89,58],[92,64],[91,69],[86,72],[80,70],[77,65]],hair,[[87,59],[90,63],[89,68],[84,70],[84,65]],[[81,59],[85,58],[87,60],[81,63]]);
 // 腿獨立於上半身，四個影格只改這一層。
 const legLayers=[];
 for(let f=0;f<5;f++){
  begin('legs');
  if(round>=4){
   const source=f===0?api.getShaperSide():api.getShaperWalk()[f-1];
   const bodyMask=new Uint8Array(16384),shoeMask=new Uint8Array(16384);
   for(let y=92;y<128;y++)for(let x=0;x<128;x++){const i=y*128+x,[r,g,b,a]=source.data.slice(i*4,i*4+4);if(!a)continue;bodyMask[i]=1;if(y>=107||y>=99&&((r>50&&r>g*1.4&&r>b*1.25)||(r+g+b>360)))shoeMask[i]=1;}
   const expanded=shoeMask.slice();for(let i=0;i<16384;i++)if(bodyMask[i]&&[-128,-1,1,128].some(n=>shoeMask[i+n]))expanded[i]=1;
   const bare=['PL','ME','TW','RI'].includes(role);
   for(let y=92;y<128;y++)for(let x=0;x<128;x++){const i=y*128+x;if(!bodyMask[i])continue;const rgb=Array.from(source.data.slice(i*4,i*4+3)),shoe=expanded[i],p=shoe?shoes:bare?skin:pants;
    const tone=(rgb[0]*3+rgb[1]*6+rgb[2])/10;
    const edge=[-128,-1,1,128].some(n=>!bodyMask[i+n]);
    let index=shoe?(tone>170?0:tone>65?1:2):(tone>65?0:tone>33?1:2);
    if(edge)index=p.length-1;paintKind=shoe?'fixed':bare?'skin':'cloth';dot(x,y,p[index]);
   }
   if(round>=5){
    // 合併單獨的亮度雜點，輪廓及膝／踝幾何完全不變。
    const before=layer.canvas.data.slice();
    for(let y=93;y<111;y++)for(let x=45;x<80;x++){const i=y*128+x;if(!bodyMask[i]||[-128,-1,1,128].some(n=>!bodyMask[i+n]))continue;
     const counts=new Map();for(const n of [-129,-128,-127,-1,0,1,127,128,129])if(bodyMask[i+n]&&expanded[i+n]===expanded[i]){const c=Array.from(before.slice((i+n)*4,(i+n)*4+3)).join(',');counts.set(c,(counts.get(c)||0)+1);}
     const own=Array.from(before.slice(i*4,i*4+3)).join(','),ranked=[...counts].sort((a,b)=>b[1]-a[1]);
     if(counts.get(own)<2&&ranked[0]?.[1]>=4)layer.canvas.data.set(ranked[0][0].split(',').map(Number),i*4);
    }
   }
   legLayers.push(layers.pop());continue;
  }
  const poses=[[[61,93,8,16],[67,93,8,17]],[[66,93,8,15],[58,94,8,14]],[[64,93,8,16],[65,96,8,11]],[[59,93,8,16],[68,94,8,14]],[[65,94,8,13],[63,93,8,16]]][f];
  for(const [idx,[x,y,w,h]]of poses.entries()){
   const bare=['PL','ME','TW'].includes(role)||role==='RI',p=bare?skin:pants;
   paintKind=bare?'skin':'cloth';
   shape([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],p,[[x+w-3,y],[x+w,y],[x+w,y+h],[x+w-3,y+h]],[[x+1,y+1],[x+3,y+1],[x+3,y+h-1],[x+1,y+h-1]]);
   paintKind='fixed';
   shape([[x-3,y+h-3],[x+w-1,y+h-3],[x+w+1,y+h],[x+w+1,(round>=3?112:113)-(idx&&f===2?2:0)],[x-5,(round>=3?112:113)-(idx&&f===2?2:0)],[x-5,y+h]],shoes,[[x+w-3,y+h-2],[x+w,y+h],[x+w,112],[x+w-3,112]],[[x-3,y+h],[x+1,y+h],[x+1,y+h+1],[x-3,y+h+1]]);
   if(role==='RI'||role==='CO'){rect(x-3,110,10,1,shoes[0]);rect(x+1,y+h-2,4,1,shoes[0]);}
  }
  legLayers.push(layers.pop());
 }
 begin('skin');shape([[59,62],[71,62],[72,74],[58,74]],skin,[[68,63],[71,63],[71,74],[68,74]]);
 begin('cloth');
 const torso=[[58,68],[68,67],[74,70],[77,79],[76,91],[72,95],[56,94],[54,86],[54,75]];
 shape(torso,cloth,[[71,70],[75,74],[75,90],[71,94],[69,87]],[[58,70],[62,69],[61,86],[57,89]]);
 if(d.cloth==='vest'){
  const shirt=palette('top',[[255,246,243],[238,229,230],[181,167,170],[112,94,98]]);
  shape([[58,68],[64,69],[63,81],[57,79],[54,72]],shirt,null,[[57,69],[60,70],[60,76],[57,74]]);
  if(round<4)shape([[70,72],[74,74],[78,83],[76,87],[69,85],[68,78]],shirt,[[74,77],[77,83],[75,85],[73,81]]);
  line([[61,70],[60,76],[64,79],[61,82],[63,91]],cloth[3]);rect(62,83,1,1,shirt[1]);rect(62,88,1,1,shirt[1]);line([[65,85],[69,84]],cloth[3]);
 }
 if(d.cloth==='blouse'){line([[58,68],[62,73],[65,69]],cloth[3]);line([[62,75],[62,86]],cloth[2]);for(const y of [77,81,85])rect(63,y,1,1,cloth[3]);}
 if(d.cloth==='dress'){
  shape([[56,84],[73,84],[80,97],[76,100],[53,100],[50,97]],cloth,[[70,86],[73,87],[78,97],[73,98],[69,91]],[[56,87],[60,86],[57,97],[53,97]]);
  rect(54,84,20,2,nearest(allowed,[93,72,36]));line([[53,98],[76,98]],cloth[0]);rect(62,73,2,9,nearest(allowed,[240,196,101]));
 }
 if(d.cloth==='uniform'){
  shape([[56,87],[73,87],[78,100],[53,100]],pants,[[70,89],[73,89],[76,99],[71,99]],[[58,89],[61,89],[58,98],[55,98]]);
  line([[59,69],[62,73],[66,69]],cloth[3]);rect(58,78,6,4,cloth[2]);rect(59,79,4,1,cloth[0]);rect(55,87,20,3,pants[3]);rect(59,87,3,3,nearest(allowed,[236,175,73]));
 }
 if(d.cloth==='coat'){
  shape([[57,69],[64,72],[70,68],[74,72],[77,94],[74,99],[67,99],[65,85],[62,99],[55,99],[53,94]],cloth,[[72,73],[75,79],[76,95],[72,97],[69,86]],[[57,73],[60,75],[58,95],[55,95]]);
  const shirt=palette('top',[[246,227,189],[226,198,157],[193,162,122],[141,106,78]]);
  shape([[61,70],[66,71],[68,94],[62,94]],shirt,null,[[62,74],[64,74],[65,89],[63,89]]);line([[59,71],[61,77],[59,80],[61,85]],cloth[3]);line([[69,72],[67,78],[70,82],[68,87]],cloth[2]);rect(69,88,5,4,cloth[2]);rect(70,89,3,1,cloth[0]);
 }
 if(d.cloth==='overalls'){
  shape([[58,77],[70,77],[73,87],[73,98],[56,98],[56,86]],pants,[[68,79],[71,82],[72,97],[68,97]],[[59,79],[62,79],[61,94],[58,94]]);
  rect(59,70,3,11,pants[3]);rect(60,70,1,10,pants[0]);rect(69,70,3,11,pants[2]);rect(60,79,1,1,cloth[0]);line([[60,84],[66,84],[66,88],[60,88],[60,84]],pants[2]);
 }
 if(d.cloth==='pinkdress'){
  shape([[56,87],[73,87],[80,102],[76,104],[52,104],[50,101]],pants,[[69,89],[73,90],[78,102],[72,102]],[[57,90],[61,89],[58,101],[53,101]]);
  rect(55,87,19,3,nearest(allowed,[105,67,51]));rect(60,87,3,3,nearest(allowed,[220,157,72]));line([[57,72],[61,75],[65,72]],cloth[0]);
 }
 if(d.cloth==='hawaiian'){
  shape([[57,69],[62,72],[66,70],[73,72],[77,92],[70,95],[66,80],[62,94],[55,94],[53,85]],cloth,[[71,73],[75,80],[76,91],[71,93],[68,83]],[[56,74],[59,74],[58,90],[55,90]]);
  line([[58,70],[61,77],[58,79],[61,85]],cloth[2]);line([[68,72],[65,78],[69,81],[67,86]],cloth[2]);
  for(const [x,y]of [[56,78],[72,78],[57,88],[72,88]]){const yellow=nearest(allowed,[255,207,60]),gold=nearest(allowed,[233,155,20]);rect(x-1,y,5,3,yellow);rect(x,y-1,3,5,yellow);rect(x+1,y+1,1,1,gold);rect(x+3,y+3,2,2,nearest(allowed,[100,131,66]));}
  shape([[57,94],[72,94],[73,101],[56,101]],pants,null,[[58,95],[61,95],[61,99],[58,99]]);
 }
 // 手臂保持側身垂下，不再把所有角色套上形塑者帽 T 的袖子。
 begin('skin');shape(round>=4?[[63,85],[69,85],[71,88],[70,91],[67,93],[63,91],[62,88]]:[[70,83],[76,83],[77,89],[75,92],[71,91],[69,88]],skin,round>=4?[[68,86],[70,88],[69,91],[67,91]]:[[74,85],[76,85],[76,89],[74,90]],round>=4?[[64,86],[66,86],[66,90],[64,89]]:[[71,85],[73,85],[73,88],[71,88]]);
 begin('cloth');const sleeve=role==='IMP'?palette('top',[[255,246,243],[238,229,230],[181,167,170],[112,94,98]]):cloth;
 if(round>=5&&role==='IMP')sleeve.push(nearest(sourceColors('top'),[35,27,32]));
 shape(round>=4?[[63,71],[68,72],[71,77],[71,84],[69,87],[62,87],[60,81],[60,75]]:[[69,71],[73,72],[77,80],[76,85],[70,85],[68,79]],round>=2?sleeve:cloth,round>=4?[[68,74],[70,77],[70,84],[68,86],[67,81]]:[[73,75],[76,80],[75,84],[73,84]],round>=4?[[63,74],[65,74],[66,81],[64,83],[62,79]]:[[70,74],[72,75],[73,81],[71,81]]);
 if(round>=4){line([[61,75],[61,81],[63,85]],sleeve[sleeve.length-1]);line([[63,86],[68,86]],sleeve[sleeve.length-1]);}
 if(round>=2){
  if(role==='IMP'){rect(70,84,6,2,sleeve[2]);line([[70,85],[75,85]],sleeve[0]);}
  if(role==='PL'){line([[58,91],[56,96]],cloth[2]);line([[68,91],[71,97]],cloth[2]);for(const x of [54,58,62,66,70,74])rect(x,98,2,1,cloth[0]);}
  if(role==='ME'){line([[62,91],[60,98]],pants[2]);line([[69,91],[72,99]],pants[2]);line([[73,78],[75,81]],cloth[0]);}
  if(role==='CF')line([[56,81],[57,85],[60,86]],cloth[2]);
  if(role==='TW'){line([[61,91],[58,101]],pants[2]);line([[69,91],[74,102]],pants[2]);}
  if(role==='SP'){rect(70,89,4,1,cloth[0]);rect(63,80,1,1,nearest(allowed,[141,106,78]));}
  if(role==='CO'){line([[57,93],[62,92]],pants[2]);rect(71,82,4,2,cloth[0]);}
 }
 if(round>=3){
  if(role==='PL'){line([[55,72],[58,75],[62,73]],cloth[0]);for(const x of [55,59,63,67,71,75]){rect(x,98,2,2,cloth[0]);dot(x,97,cloth[2]);}}
  if(role==='CF'){line([[56,83],[58,85],[60,85]],cloth[0]);rect(63,74,1,1,cloth[3]);}
  if(role==='SP'){line([[70,90],[73,90],[73,92]],cloth[2]);line([[55,96],[59,96]],cloth[0]);}
  if(role==='RI'){const green=nearest(allowed,[100,131,66]);for(const [x,y]of [[71,75],[73,83],[56,84]]){rect(x,y,2,3,green);rect(x+1,y+2,2,1,green);}}
 }
 if(round>=4){
  // 直接沿用 SH 的 38×38 頭皮解剖輪廓，重新取該角色正面膚色，不拉長執行者的臉。
  begin('skin');const head=decode(api.shaperSidePixels[0]);
  for(let y=0;y<=66;y++)for(let x=0;x<128;x++){const i=(y*128+x)*4,[r,g,b,a]=head.data.slice(i,i+4);if(!a)continue;const tone=(r*3+g*6+b)/10;
   const edge=[-128,-1,1,128].some(n=>!head.data[i+n*4+3]);
   const index=edge||tone<70?4:tone<130?3:tone<175?2:tone<205?1:0;dot(x,y,skin[index]);
  }
  begin('fixed');const face=decode(part('face').pixels);
  const roi={IMP:[49,46,61,55],CF:[49,48,61,56],PL:[51,46,61,56],ME:[50,44,61,54],SP:[51,46,61,56],CO:[49,46,61,53],TW:[50,45,61,55],RI:[48,45,61,55]}[role];
  if(role!=='CO')for(let y=0;y<10;y++)for(let x=0;x<11;x++){
   const sx=roi[0]+Math.floor(x*(roi[2]-roi[0]+1)/11),sy=roi[1]+Math.floor(y*(roi[3]-roi[1]+1)/10),i=(sy*128+sx)*4;
   if(face.data[i+3])dot(50+x,46+y,Array.from(face.data.slice(i,i+3)));
  }
  // 耳朵內緣、鼻子、嘴巴和頰影依 SH 的相對位置；外部保持透明。
  line(round>=5?[[67,55],[69,56],[68,59]]:[[66,54],[69,54],[70,56],[69,59],[67,60]],skin[3]);rect(63,56,2,2,skin[2]);
  rect(51,57,3,1,nearest(allowed,[255,169,186]));line([[49,62],[52,62]],nearest(allowed,[98,45,40]));
  if(role==='CO'){
   const smile=nearest(allowed,[86,38,32]),pink=nearest(allowed,[241,128,135]),tooth=nearest(allowed,[255,240,218]);
   line([[51,53],[52,51],[54,50],[56,50],[58,52]],smile);line([[52,46],[55,45],[58,46]],smile);
   shape([[50,59],[57,59],[57,62],[55,64],[52,64],[50,62]],[tooth,pink,pink,smile]);rect(51,60,5,1,tooth);rect(52,62,3,1,pink);
  }
 }else{
 begin('skin');shape([[55,32],[67,29],[76,33],[80,41],[80,55],[77,61],[70,66],[58,66],[51,62],[48,59],[48,53],[47,53],[47,52],[48,51],[48,41],[51,36]],skin,[[76,38],[79,41],[79,55],[76,60],[70,64],[70,60],[75,54]],[[52,39],[57,35],[62,35],[58,42],[52,48]]);
 shape([[75,48],[79,47],[81,50],[80,56],[77,58],[75,55]],skin,[[78,50],[80,51],[79,55],[77,56]]);
 // 一隻眼睛直接取自原稿，保留虹膜、瞳孔及亮點；排除另一隻眼。
 begin('fixed');const face=decode(part('face').pixels);
 for(let y=44;y<=57;y++)for(let x=48;x<=61;x++){const i=(y*128+x)*4;if(face.data[i+3]){const xx=x-48+50,yy=y;dot(xx,yy,Array.from(face.data.slice(i,i+3)));}}
 rect(51,57,4,2,nearest(allowed,[255,169,186]));line([[49,61],[52,61]],nearest(allowed,[170,103,89]));dot(47,53,skin[2]);
 // 第三輪試過張嘴，但破壞側臉輪廓；退回第二輪的小笑嘴。
 }
 begin('hair');shape(d.hair,hair,d.shade,d.shine);
 // 髮束線只在輪廓內，不使用隨機噪點或橫條掃描。
 if(round>=2){
  const hairMask=hairMaskFor(d),strokes=role==='RI'?[[[53,27],[58,25],[61,26]],[[49,36],[53,35],[55,37]],[[76,32],[80,35],[79,39]],[[79,45],[82,47],[80,50]],[[72,23],[75,25],[75,28]]]:role==='CF'?[[[57,31],[62,28],[67,28]],[[76,41],[79,44],[78,48]],[[77,55],[80,57],[78,60]]]:role==='IMP'?[[[49,35],[55,32],[62,32]],[[57,28],[64,27],[70,30]],[[74,34],[78,39],[78,43]]]:[[[54,33],[59,30],[65,30]],[[77,39],[78,45],[77,50]]];
  const keep=layer.canvas;for(const points of strokes){const temp=new Canvas();layer.canvas=temp;line(points,hair[2]);layer.canvas=keep;for(let i=0;i<16384;i++)if(hairMask[i]&&(!round||round<4||[-128,-1,1,128].every(n=>hairMask[i+n]))&&temp.data[i*4+3])keep.data.set(temp.data.slice(i*4,i*4+4),i*4);}
  if(role==='PL'){line([[78,55],[79,64],[78,74],[80,83],[79,88]],hair[0]);line([[81,65],[82,75],[81,82]],hair[2]);}
  if(role==='RI'){
   // 每個捲髮是相連的小 C 形，不用鋸齒尖刺表示捲度。
   for(const [x,y]of [[52,29],[60,23],[72,26],[79,36],[81,47]]){
    const points=[[x+3,y],[x,y],[x-1,y+2],[x,y+4],[x+3,y+4],[x+4,y+2]];
    const temp=new Canvas();layer.canvas=temp;line(points,hair[2]);layer.canvas=keep;
    for(let i=0;i<16384;i++)if(hairMask[i]&&(!round||round<4||[-128,-1,1,128].every(n=>hairMask[i+n]))&&temp.data[i*4+3])keep.data.set(temp.data.slice(i*4,i*4+4),i*4);
   }
  }
  if(round>=3&&role==='IMP'){
   line([[51,33],[55,30],[61,29],[65,30]],hair[0]);
   line([[71,30],[75,32],[78,36]],hair[0]);
  }
 }
 if(round>=4){
  const mask=hairMaskFor(d),keep=layer.canvas;
  const strands={IMP:[[[43,34],[49,29],[56,27],[64,28]],[[50,37],[56,33],[61,33]],[[70,29],[76,32],[80,37]]],CF:[[[43,34],[49,28],[56,25],[64,25]],[[51,35],[56,30],[62,28]],[[74,30],[78,36],[78,40]]],PL:[[[42,36],[48,30],[55,27],[63,26]],[[51,36],[58,32],[64,32]],[[78,49],[80,62],[79,73]]],ME:[[[42,34],[49,29],[56,27]],[[71,30],[77,35],[78,40]]],SP:[[[43,33],[49,28],[57,25],[64,24]],[[50,38],[56,32],[62,30]],[[72,29],[77,34],[78,39]]],CO:[[[42,35],[49,30],[56,27]],[[52,33],[57,30],[62,29]],[[70,30],[76,34],[79,39]]],TW:[[[42,35],[48,29],[56,25],[63,24]],[[49,38],[55,32],[61,29]],[[72,28],[77,33],[79,38]]],RI:[[[42,33],[47,28],[54,25]],[[54,27],[59,22],[64,21]],[[71,25],[77,29],[80,34]]]}[role];
  for(const points of strands){const temp=new Canvas();layer.canvas=temp;line(points,hair[0]);layer.canvas=keep;
   for(let i=0;i<16384;i++)if(mask[i]&&[-128,-1,1,128].every(n=>mask[i+n])&&temp.data[i*4+3])keep.data.set(temp.data.slice(i*4,i*4+4),i*4);
  }
 }
 if(round>=5){
  const mask=hairMaskFor(d),data=layer.canvas.data;
  // 深色後腦面積與細髮絲分開：第五色形成連續髮束，不畫隨機條紋。
  for(let y=36;y<65;y++)for(let x=69;x<90;x++){const i=y*128+x;if(!mask[i]||[-128,-1,1,128].some(n=>!mask[i+n]))continue;
   const posterior=[1,2].some(n=>!mask[i+n]);if(posterior||(round<6&&x>=76&&x<=78&&y>=44&&y<=53))dot(x,y,hair[3]);
  }
 }
 if(round>=6){
  const mask=hairMaskFor(d),keep=layer.canvas;
  const deepStrands={IMP:[[[74,33],[79,38],[79,46],[73,52]],[[50,35],[57,31],[63,31]]],CF:[[[75,34],[79,40],[77,48],[72,54]],[[48,37],[55,32],[61,31]]],PL:[[[77,36],[80,44],[78,53],[74,59]],[[78,64],[81,75],[80,85]]],ME:[[[74,40],[77,46],[75,54],[72,57]]],SP:[[[74,34],[78,41],[76,49],[72,53]],[[51,38],[58,32],[63,31]]],CO:[[[73,35],[78,41],[76,48],[71,54]],[[45,36],[51,32],[57,31]]],TW:[[[75,34],[79,42],[76,50],[72,54]],[[49,37],[55,31],[61,29]]],RI:[[[72,31],[78,36],[79,41],[76,45]],[[77,46],[79,49],[76,53],[72,54]],[[45,35],[48,31],[53,30],[55,32]]]}[role];
  for(const points of deepStrands){const temp=new Canvas();layer.canvas=temp;line(points,hair[3]);layer.canvas=keep;
   for(let i=0;i<16384;i++)if(mask[i]&&[-128,-1,1,128].every(n=>mask[i+n])&&temp.data[i*4+3])keep.data.set(temp.data.slice(i*4,i*4+4),i*4);
  }
  // 瀏海高光沿個別髮束走向向前收束，避免整片扁平色塊。
  const tips={IMP:[[43,36],[48,33],[54,32]],CF:[[44,36],[49,32],[55,30]],PL:[[44,36],[49,32],[55,31]],ME:[[49,38],[54,37],[59,38]],SP:[[45,37],[50,33],[56,30]],CO:[[43,36],[48,32],[54,30]],TW:[[44,37],[49,32],[55,29]],RI:[[43,37],[46,34],[50,33]]}[role];
  const temp=new Canvas();layer.canvas=temp;line(tips,hair[0]);
  if(role==='ME'){line([[53,40],[56,41],[58,43]],hair[0]);line([[73,42],[75,46],[74,50]],hair[0]);}
  layer.canvas=keep;
  for(let i=0;i<16384;i++)if(mask[i]&&[-128,-1,1,128].every(n=>mask[i+n])&&temp.data[i*4+3])keep.data.set(temp.data.slice(i*4,i*4+4),i*4);
 }
 begin('fixed');
 if(role==='PL'){
  const flower=palette('hairpiece',[[255,240,164],[240,196,101],[184,135,54],[125,88,40]]);
  shape([[49,31],[52,32],[54,30],[56,33],[59,33],[59,36],[62,38],[59,40],[59,43],[55,42],[52,45],[51,41],[47,41],[48,37],[46,35]],flower,[[56,36],[59,37],[58,41],[55,40]],[[49,34],[52,33],[53,35],[50,37]]);rect(52,36,4,4,flower[2]);rect(53,36,2,2,flower[0]);
 }
 if(role==='ME'){
  const cap=palette('hat',[[72,77,128],[55,61,107],[41,45,82],[23,24,39]]);
  shape([[45,27],[49,24],[62,15],[67,13],[75,17],[83,24],[85,29],[81,33],[47,33]],cap,[[76,20],[82,25],[83,29],[77,31]],[[49,26],[63,17],[67,16],[69,18],[54,27]]);
  shape(round>=6?[[43,31],[81,31],[80,37],[47,37],[39,36],[39,34]]:[[45,31],[81,31],[80,37],[49,37],[42,36],[42,34]],cap,[[72,32],[80,32],[79,36],[71,36]],[[47,32],[65,32],[62,34],[44,35]]);
  rect(53,28,3,4,nearest(allowed,[255,207,104]));dot(54,31,nearest(allowed,[236,175,73]));
 }
 if(role==='SP'){
  const rim=palette('eyewear',[[162,118,100],[125,87,76],[77,53,50],[65,43,41]]);
  line(round>=4?[[49,49],[59,49],[61,51],[60,56],[51,57],[49,55],[49,49]]:[[49,51],[58,51],[60,53],[59,58],[51,59],[49,57],[49,51]],rim[3]);line(round>=4?[[61,51],[68,53]]:[[60,53],[77,51]],rim[2]);dot(51,round>=4?50:52,rim[0]);
 }
 if(role==='CO'){
  const scarf=palette('neck',[[255,154,67],[233,112,49],[107,62,128],[56,43,99]]);
  shape([[55,65],[69,65],[73,69],[69,73],[54,71]],scarf,[[66,66],[70,68],[68,71],[63,71]],[[56,66],[62,66],[61,68],[55,68]]);
  shape([[67,70],[72,71],[74,84],[71,88],[67,84]],scarf,[[71,73],[73,83],[71,86],[70,80]],[[68,72],[69,72],[70,83],[68,82]]);rect(68,76,4,2,scarf[2]);rect(69,82,4,2,scarf[2]);
 }
 if(role==='CF'){
  const c=nearest(allowed,[184,117,193]);shape([[76,33],[80,35],[80,39],[77,38],[74,40],[74,36]],hair);rect(76,36,2,2,c);
 }
 if(role==='TW'){
  // 前肩的粗辮子，逐節交錯但連成整束，末端蝴蝶結接在髮束上。
  begin('hair');for(let i=0;i<7;i++){const x=74+(i%2)-(round>=3?Math.floor(i*.9):0),y=57+i*4;shape([[x,y],[x+5,y-1],[x+8,y+3],[x+4,y+7],[x,y+5],[x-2,y+2]],hair,[[x+4,y+1],[x+7,y+3],[x+4,y+6],[x+2,y+4]],[[x,y+1],[x+3,y],[x+4,y+2],[x+1,y+3]]);}
  begin('fixed');rect(round>=3?72:77,85,5,2,nearest(allowed,[169,39,88]));
 }
 if(role==='RI'){
  const ear=palette('ear',[[255,243,175],[255,209,106],[141,77,34],[66,42,34]]);shape([[77,59],[80,60],[82,63],[80,66],[77,64],[75,62]],ear,null,[[77,60],[79,61],[78,63]]);
 }
 if(round>=6){
  // 在真正合成的外緣補深色，內部高光、眼睛亮點和衣服花紋不動。
  // 修正在原來所屬圖層上，所以換髮色／衣色仍會染到同一個外框。
  const candidates=allowed.filter(({rgb})=>(rgb[0]*3+rgb[1]*6+rgb[2])/10<85&&Math.max(...rgb)>18);
  for(const legs of legLayers){
   const canvas=new Canvas(),owner=new Int16Array(16384).fill(-1),all=[legs,...layers];
   all.forEach((l,j)=>{canvas.ctx.drawImage(l.canvas,0,0);for(let i=0;i<16384;i++)if(l.canvas.data[i*4+3])owner[i]=j;});
   const pixels=canvas.data;
   for(let i=129;i<16255;i++)if(pixels[i*4+3]&&[-128,-1,1,128].some(n=>!pixels[(i+n)*4+3])){
    const rgb=Array.from(pixels.slice(i*4,i*4+3));
    if((rgb[0]*3+rgb[1]*6+rgb[2])/10>=85)all[owner[i]].canvas.data.set(nearest(candidates,rgb.map(c=>c*.19)),i*4);
   }
  }
 }
 // 完整每角色、每圖層 RLE，可用 Piskel 匯出的同尺寸圖層直接替換。
 function encode(canvas){const bytes=[];for(let y=0;y<128;y++){let x=0;while(x<128){if(!canvas.data[(y*128+x)*4+3]){x++;continue;}const start=x;while(x<128&&canvas.data[(y*128+x)*4+3])x++;bytes.push(y,start,x-start);for(let k=start;k<x;k++)bytes.push(...canvas.data.slice((y*128+k)*4,(y*128+k)*4+4));}}return Buffer.from(bytes).toString('base64');}
 result[role]={layers:layers.map(l=>({slot:l.slot,pixels:encode(l.canvas)})),legs:legLayers.map(l=>({pixels:encode(l.canvas),clothMask:encode(l.clothMask),skinMask:encode(l.skinMask)}))};
}
const file=path.join(root,'game/avatar.js'),code=fs.readFileSync(file,'utf8');
const block='  // ===== 獨立側面像素資料（128×128，RGBA 列段 RLE；可逐角色替換） =====\n  const roleSideArt = '+JSON.stringify(result,null,2).split('\n').join('\n  ')+';\n  // ===== 獨立側面像素資料結束 =====';
const marker=/  \/\/ ===== 獨立側面像素資料[\s\S]*?  \/\/ ===== 獨立側面像素資料結束 =====/;
fs.writeFileSync(file,marker.test(code)?code.replace(marker,block):code.replace('  const sideSprites =',block+'\n  const sideSprites ='));
console.log('wrote independent side layers, review round '+round);
