// 離線像素檢視器：只用 Node 內建模組，不連網、不載入套件。
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'../..');
class Canvas {
  constructor(w=128,h=128){this.width=w;this.height=h;this.data=new Uint8ClampedArray(w*h*4);this.ctx=new Context(this);}
  getContext(){if(this.data.length!==this.width*this.height*4)this.data=new Uint8ClampedArray(this.width*this.height*4);return this.ctx;}
}
class Context {
  constructor(canvas){this.canvas=canvas;this.matrix=[1,0,0,1,0,0];this.stack=[];this.fillStyle='#000000';}
  createImageData(w,h){return {width:w,height:h,data:new Uint8ClampedArray(w*h*4)};}
  getImageData(x,y,w,h){const out=this.createImageData(w,h),c=this.canvas;for(let j=0;j<h;j++)for(let i=0;i<w;i++)out.data.set(c.data.slice(((y+j)*c.width+x+i)*4,((y+j)*c.width+x+i)*4+4),(j*w+i)*4);return out;}
  putImageData(im,x,y){for(let j=0;j<im.height;j++)for(let i=0;i<im.width;i++)this.canvas.data.set(im.data.slice((j*im.width+i)*4,(j*im.width+i)*4+4),((y+j)*this.canvas.width+x+i)*4);}
  save(){this.stack.push([...this.matrix]);} restore(){this.matrix=this.stack.pop();}
  translate(x,y){const m=this.matrix;m[4]+=m[0]*x+m[2]*y;m[5]+=m[1]*x+m[3]*y;}
  scale(x,y){const m=this.matrix;m[0]*=x;m[1]*=x;m[2]*=y;m[3]*=y;}
  pixel(x,y,rgba){const c=this.canvas;if(x>=0&&y>=0&&x<c.width&&y<c.height&&rgba[3])c.data.set(rgba,(y*c.width+x)*4);}
  drawImage(src,...a){if(!src)return;let sx=0,sy=0,sw=src.width,sh=src.height,dx,dy,dw,dh;if(a.length===2){[dx,dy]=a;dw=sw;dh=sh;}else if(a.length===4){[dx,dy,dw,dh]=a;}else [sx,sy,sw,sh,dx,dy,dw,dh]=a;const m=this.matrix;
    for(let j=0;j<dh;j++)for(let i=0;i<dw;i++){const ox=Math.floor(sx+i*sw/dw),oy=Math.floor(sy+j*sh/dh);this.pixel(Math.floor(m[0]*(dx+i+.5)+m[2]*(dy+j+.5)+m[4]),Math.floor(m[1]*(dx+i+.5)+m[3]*(dy+j+.5)+m[5]),src.data.slice((oy*src.width+ox)*4,(oy*src.width+ox)*4+4));}}
  fillRect(x,y,w,h){const hex=this.fillStyle.replace('#',''),rgb=hex.match(/../g).map(v=>parseInt(v,16));for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)this.pixel(i,j,[...rgb,255]);}
  clearRect(x,y,w,h){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)this.canvas.data.fill(0,(j*this.canvas.width+i)*4,(j*this.canvas.width+i)*4+4);}
}
const document={createElement:tag=>tag==='canvas'?new Canvas():{style:{},append(){},textContent:''},head:{append(){}}};
const window={};window.Game={avatarFor:()=>null};
const sandbox={window,document,atob:s=>Buffer.from(s,'base64').toString('binary'),performance:{now:()=>0},console};vm.createContext(sandbox);
for(const file of ['data/items.js','data/students.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),sandbox);
function loadAvatar(code){code=code.replace('window.drawAvatar = drawAvatar;',`window.review={rolePortraits,wardrobeArt,roleSideArt:typeof roleSideArt==='undefined'?null:roleSideArt,decodeLayer,getShaperSide,getShaperWalk,shaperSidePixels,shaperWalkPixels,generatedSide,roleWardrobe,rolePreset,wardrobeComposite};window.drawAvatar = drawAvatar;`);vm.runInContext(code,sandbox);return window.review;}
const api=loadAvatar(fs.readFileSync(path.join(root,'game/avatar.js'),'utf8'));
function crc(buf){let n=0xffffffff;for(const b of buf){n^=b;for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;}return (n^0xffffffff)>>>0;}
function chunk(type,data){const name=Buffer.from(type),b=Buffer.alloc(12+data.length);b.writeUInt32BE(data.length);name.copy(b,4);data.copy(b,8);b.writeUInt32BE(crc(Buffer.concat([name,data])),8+data.length);return b;}
function png(canvas,file,scale=1){const w=canvas.width*scale,h=canvas.height*scale,raw=Buffer.alloc(h*(w*4+1));for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(Math.floor(y/scale)*canvas.width+Math.floor(x/scale))*4;Buffer.from(canvas.data.slice(i,i+4)).copy(raw,y*(w*4+1)+1+x*4);}const ih=Buffer.alloc(13);ih.writeUInt32BE(w);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6;fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),chunk('IHDR',ih),chunk('IDAT',zlib.deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]));}
const roles=['SH','IMP','CF','PL','ME','SP','CO','TW','RI'];
const font={F:['111','100','110','100','100'],R:['110','101','110','101','101'],O:['010','101','101','101','010'],N:['101','111','111','111','101'],T:['111','010','010','010','010'],S:['111','100','111','001','111'],I:['111','010','010','010','111'],D:['110','101','101','101','110'],E:['111','100','110','100','111'],W:['101','101','111','111','101'],A:['010','101','111','101','101'],L:['100','100','100','100','111'],K:['101','110','100','110','101'],H:['101','101','111','101','101'],M:['101','111','111','101','101'],P:['110','101','110','100','100'],C:['111','100','100','100','111'],'1':['010','110','010','010','111'],'2':['110','001','010','100','111'],'3':['110','001','010','001','110'],'4':['101','101','111','001','001']};
function label(canvas,text,x,y){for(const ch of text){const rows=font[ch]||[];rows.forEach((line,j)=>[...line].forEach((v,i)=>{if(v==='1')canvas.ctx.pixel(x+i,y+j,[47,44,56,255]);}));x+=4;}}
// 第四輪起每列都放 SH 基準，避免只憑印象比較不同角色。
function sheet(file){
 const compare=/round-[4-9]\.png$/.test(file),list=compare?roles.slice(1):roles,columns=compare?7:6;
 const out=new Canvas(128*columns,128*list.length+14);out.ctx.fillStyle='#d9d5e3';out.ctx.fillRect(0,0,out.width,out.height);
 (compare?['SH','FRONT','SIDE','WALK 1','WALK 2','WALK 3','WALK 4']:['FRONT','SIDE','WALK 1','WALK 2','WALK 3','WALK 4']).forEach((t,i)=>label(out,t,i*128+45,4));
 for(const [row,role]of list.entries()){
  const front=api.decodeLayer(api.rolePortraits[role].pixels),side=api.generatedSide(api.rolePreset(role));
  const samples=[front,side.left[0],...side.left.slice(1)];if(compare)samples.unshift(api.getShaperSide());
  samples.forEach((im,col)=>out.ctx.drawImage(im,col*128,row*128+14));label(out,role,5,row*128+60);
 }
 png(out,file,4);
}
if(require.main===module){if(process.argv[2]==='reference'){for(const role of roles)png(api.decodeLayer(api.rolePortraits[role].pixels),path.join(__dirname,'reference',role+'-front.png'),4);png(api.getShaperSide(),path.join(__dirname,'reference','SH-left.png'),4);const contact=new Canvas(128*5,128*2);[...roles.map(r=>api.decodeLayer(api.rolePortraits[r].pixels)),api.getShaperSide()].forEach((im,i)=>contact.ctx.drawImage(im,(i%5)*128,Math.floor(i/5)*128));png(contact,path.join(__dirname,'reference','contact.png'),4);}else sheet(path.join(__dirname,process.argv[2]||'preview.png'));}
module.exports={api,window,Canvas,png,roles,sheet,root,loadAvatar,label};
