// 針對每輪的實際 RLE 圖層與正式合成結果量測，不從設計座標推測成圖。
const {api,roles}=require('./render.cjs'),{alpha,bounds,region,contour,components,shades,report}=require('./analyze.cjs'),fs=require('node:fs'),path=require('node:path');
const round=Number(process.argv[2]||6),rows=[];
// 合成同一材質的圖層遮罩，將長髮以頭部區域截斷後比較。
function union(layers){const m=new Uint8Array(16384);for(const layer of layers){const p=alpha(api.decodeLayer(layer.pixels));for(let i=0;i<16384;i++)m[i]|=p[i];}return m;}
for(const role of roles.slice(1)){
 const art=api.roleSideArt[role],poses=api.generatedSide(api.rolePreset(role)).left;
 const hair=region(union(art.layers.filter(l=>l.slot==='hair')),[0,0,127,66]),hairBounds=bounds(hair);
 const skin=region(union(art.layers.filter(l=>l.slot==='skin')),[0,0,127,66]),skinBounds=bounds(skin);
 const sprite=poses[0],head=region(alpha(sprite),[0,0,127,66]),headBounds=bounds(head),edges=contour(alpha(sprite)),darkEdge=edges.slice();
 for(let i=0;i<16384;i++)if(darkEdge[i]&&(sprite.data[i*4]*3+sprite.data[i*4+1]*6+sprite.data[i*4+2])/10>=85)darkEdge[i]=0;
 const rear=[];
 const scalp=region(alpha(api.decodeLayer(api.shaperSidePixels[0])),[0,0,127,66]);
 for(let y=29;y<=50;y++){let sx=-1,hx=-1;for(let x=0;x<128;x++){if(scalp[y*128+x])sx=x;if(hair[y*128+x])hx=x;}if(sx>=0&&hx>=sx)rear.push(hx-sx);}
 rear.sort((a,b)=>a-b);
 const palette=new Set();for(const l of art.layers.filter(l=>l.slot==='hair')){const c=api.decodeLayer(l.pixels);for(let i=0;i<16384;i++)if(c.data[i*4+3])palette.add(Array.from(c.data.slice(i*4,i*4+3)).join(','));}
 let geometry=true;
 art.legs.forEach((l,f)=>{const c=api.decodeLayer(l.pixels),ref=f===0?api.getShaperSide():api.getShaperWalk()[f-1];for(let y=92;y<128;y++)for(let x=0;x<128;x++)if(Boolean(c.data[(y*128+x)*4+3])!==Boolean(ref.data[(y*128+x)*4+3]))geometry=false;});
 rows.push({role,headBounds,skinBounds,faceBaseAspect:Number((skinBounds.width/skinBounds.height).toFixed(3)),hairBounds,hairAreaRatio:Number((hairBounds.area/headBounds.area).toFixed(4)),topThickness:29-hairBounds.y,rearThicknessMedian:rear[Math.floor(rear.length/2)],rearThicknessMax:rear.at(-1),hairRGBShades:palette.size,outline:{pixels:bounds(edges).area,darkPixels:bounds(darkEdge).area,allDark:bounds(edges).area===bounds(darkEdge).area,contourComponents8:components(edges).length,nominalThickness:1},legsExactlySHAlpha:geometry,referenceHeadWidth:report.head.headBox.width});
}
fs.writeFileSync(path.join(__dirname,`round-${round}-metrics.json`),JSON.stringify({round,shReference:report.head,rows},null,2)+'\n');
console.table(rows.map(r=>({role:r.role,head:r.headBounds.width+'x'+r.headBounds.height,scalp:r.skinBounds.width+'x'+r.skinBounds.height,top:r.topThickness,rear:r.rearThicknessMedian+'/'+r.rearThicknessMax,hair:r.hairRGBShades,coverage:(r.hairAreaRatio*100).toFixed(1)+'%',outline:r.outline.darkPixels+'/'+r.outline.pixels,SHlegs:r.legsExactlySHAlpha})));
module.exports=rows;
