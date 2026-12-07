// 量測 SH 真實素材；五官與關節 ROI 是看過原稿後的語意標註，不是假裝自動辨識。
const {api,Canvas,png,root}=require('./render.cjs'),fs=require('node:fs'),path=require('node:path');
const alpha=c=>Uint8Array.from({length:16384},(_,i)=>Number(c.data[i*4+3]>0));
const luminance=rgb=>(rgb[0]*3+rgb[1]*6+rgb[2])/10;
// 回傳含兩端座標的外框及面積。
function bounds(mask){let x0=128,y0=128,x1=-1,y1=-1,n=0;for(let i=0;i<mask.length;i++)if(mask[i]){const x=i%128,y=Math.floor(i/128);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);n++;}return n?{x:x0,y:y0,width:x1-x0+1,height:y1-y0+1,area:n}:null;}
// 限制量測區域，避免頭髮長度或帽子混入頭皮比較。
function region(mask,[x0,y0,x1,y1]){return Uint8Array.from(mask,(v,i)=>v&&i%128>=x0&&i%128<=x1&&Math.floor(i/128)>=y0&&Math.floor(i/128)<=y1?1:0);}
// 四鄰接輪廓與八鄰接連通性分開計算。
function contour(mask){return Uint8Array.from(mask,(v,i)=>v&&[-128,-1,1,128].some(n=>!mask[i+n])?1:0);}
function components(mask){const seen=new Uint8Array(16384),result=[];for(let i=0;i<16384;i++){if(!mask[i]||seen[i])continue;const pixels=[i];seen[i]=1;for(let j=0;j<pixels.length;j++)for(const n of [-129,-128,-127,-1,1,127,128,129]){const k=pixels[j]+n;if(k>=0&&k<16384&&Math.abs(k%128-pixels[j]%128)<=1&&mask[k]&&!seen[k]){seen[k]=1;pixels.push(k);}}const m=new Uint8Array(16384);pixels.forEach(k=>m[k]=1);result.push({...bounds(m),pixels});}return result.sort((a,b)=>b.area-a.area);}
// 精確 RGB 數量和亮度分箱都保留，避免將細微原稿色差冒充幾百個設計明暗層次。
function shades(canvas,mask){const hist=new Map(),bins=new Set();for(let i=0;i<16384;i++)if(mask[i]){const rgb=Array.from(canvas.data.slice(i*4,i*4+3)),key=rgb.join(',');hist.set(key,(hist.get(key)||0)+1);bins.add(Math.floor(luminance(rgb)/32));}return {exactRGB:hist.size,luminanceBins32:bins.size,top:[...hist].sort((a,b)=>b[1]-a[1]).slice(0,8).map(([rgb,n])=>({rgb:'#'+rgb.split(',').map(v=>Number(v).toString(16).padStart(2,'0')).join(''),pixels:n}))};}
// 三點內角，180 度表示腿伸直。
function angle(a,b,c){const u=[a[0]-b[0],a[1]-b[1]],v=[c[0]-b[0],c[1]-b[1]];return Math.round(Math.acos(Math.max(-1,Math.min(1,(u[0]*v[0]+u[1]*v[1])/(Math.hypot(...u)*Math.hypot(...v)))))*180/Math.PI);}
const side=api.getShaperSide(),rawBody=api.decodeLayer(api.shaperSidePixels[0]),rawHair=api.decodeLayer(api.shaperSidePixels[5]),hoodie=api.decodeLayer(api.shaperSidePixels[3]);
const scalp=region(alpha(rawBody),[0,0,127,66]),hair=alpha(rawHair),head=Uint8Array.from(scalp,(v,i)=>v||hair[i]?1:0),edge=contour(head);
const scalpBox=bounds(scalp),hairBox=bounds(hair),headBox=bounds(head),rear=[];
for(let y=29;y<=50;y++){let skinX=-1,hairX=-1;for(let x=0;x<128;x++){if(scalp[y*128+x])skinX=x;if(hair[y*128+x])hairX=x;}if(skinX>=0&&hairX>=skinX)rear.push({y,pixels:hairX-skinX});}
const median=a=>a.slice().sort((a,b)=>a-b)[Math.floor(a.length/2)];
const featureRegions={ear:[64,53,70,61],brow:[52,46,60,49],eye:[50,50,58,55],nose:[45,53,47,56],mouth:[49,62,52,62],cheekShadow:[62,56,64,57]};
const features=Object.fromEntries(Object.entries(featureRegions).map(([name,b])=>[name,{roi:b,relative:[b[0]-headBox.x,b[1]-headBox.y],size:[b[2]-b[0]+1,b[3]-b[1]+1]}]));
const bodySkin=Uint8Array.from(scalp,(v,i)=>{const [r,g,b]=rawBody.data.slice(i*4,i*4+3);return v&&r>130&&r-g>20&&g-b>7?1:0;});
const visibleHand=new Uint8Array(16384),bodyHand=new Uint8Array(16384);
for(let y=83;y<=90;y++)for(let x=60;x<=73;x++){const i=y*128+x;for(const [c,m]of [[side,visibleHand],[rawBody,bodyHand]]){const [r,g,b,a]=c.data.slice(i*4,i*4+4);if(a&&r>130&&g>80&&r-g>15&&g-b>7&&r<g*1.65)m[i]=1;}}
// 以原稿可見摺線標註近／遠腳的髖、膝、踝；數字由腳本算角度。
const joints=[
 {near:[[63,92],[59,100],[54,107]],far:[[66,92],[69,98],[72,105]]},
 {near:[[63,92],[64,100],[60,107]],far:[[66,92],[68,97],[68,104]]},
 {near:[[66,92],[69,98],[72,105]],far:[[63,92],[59,100],[54,107]]},
 {near:[[63,92],[62,98],[66,105]],far:[[66,92],[63,100],[58,107]]}
];
const soleROIs=[{near:[46,100,66,111],far:[67,99,78,109]},{near:[51,104,69,111],far:[70,99,73,108]},{near:[67,99,78,109],far:[46,100,66,111]},{near:[70,99,73,108],far:[51,104,69,111]}];
const walk=api.getShaperWalk().map((c,f)=>{
 const legs=region(alpha(c),[0,92,127,127]),red=new Uint8Array(16384);
 for(let y=99;y<128;y++)for(let x=0;x<128;x++){const i=y*128+x,[r,g,b,a]=c.data.slice(i*4,i*4+4);if(a&&r>50&&r>g*1.6&&r>b*1.3)red[i]=1;}
 const shoes=components(red).filter(c=>c.area>=4).slice(0,2).map(({pixels,...b})=>({...b,liftFrom111:111-(b.y+b.height-1)}));
 return {frame:f+1,headBounds:bounds(region(alpha(c),[0,0,127,65])),legBounds:bounds(legs),shoes,soleROIs:soleROIs[f],soleLiftFrom111:Object.fromEntries(Object.entries(soleROIs[f]).map(([name,roi])=>{const b=bounds(region(legs,roi));return [name,111-(b.y+b.height-1)];})),joints:joints[f],kneeAngles:{near:angle(...joints[f].near),far:angle(...joints[f].far)}};
});
const fullEdge=contour(alpha(side));
const report={method:{head:'body alpha y<=66 union original hair alpha; inclusive bounds',scalp:'underlying original body head alpha, including its outline',rear:'posterior extension at equal y, rows29..50; report median/max rather than subtract unrelated bounding-box extrema',features:'manual semantic ROI traced against SH pixels; relative to head top-left',walk:'joints manually traced, knee angle computed; shoe red connected components exclude neutral soles',shades:'exact RGB plus 32-luma bins; RGB microvariation is not an independent artistic shade'},head:{headBox,scalpBox,hairBox,hairAreaRatio:Number((hairBox.area/headBox.area).toFixed(4)),topThickness:scalpBox.y-hairBox.y,rearThicknessMedian:median(rear.map(r=>r.pixels)),rearThicknessMax:Math.max(...rear.map(r=>r.pixels)),rearRows:rear},outline:{boundaryPixels:bounds(edge).area,boundaryComponents8:components(edge).length,colors:shades(side,edge),nominalWidth:1,fullBodyBoundaryPixels:bounds(fullEdge).area,fullBodyBoundaryComponents8:components(fullEdge).length,note:'1px outer stroke; intersections with hair shadow form thicker dark clusters, not a uniform multi-pixel outline'},shades:{hair:shades(rawHair,hair),skin:shades(rawBody,bodySkin),hoodie:shades(hoodie,alpha(hoodie))},features:{...features,blush:{present:false,note:'SH has olive/brown cheek shadow rather than a separate pink blush; eight roles keep their front blush palette'}},arm:{bodyHandROI:bounds(bodyHand),visibleHand:bounds(visibleHand),note:'hoodie covers the original bare hand; sleeve has a dark inner seam. Eight roles expose a hand below cuff as requested.'},walk};
if(require.main===module){
fs.writeFileSync(path.join(__dirname,'sh-metrics.json'),JSON.stringify(report,null,2)+'\n');
const detail=new Canvas(128*5,128);[side,...api.getShaperWalk()].forEach((c,i)=>detail.ctx.drawImage(c,i*128,0));png(detail,path.join(__dirname,'reference/SH-poses.png'),6);
console.log(JSON.stringify(report,null,2));
}
module.exports={report,alpha,bounds,region,contour,components,shades,angle};
