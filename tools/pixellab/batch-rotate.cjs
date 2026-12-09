// PixelLab MCP batch; outputs only, outside the repository. No generation retries.
const fs=require('node:fs/promises'),path=require('node:path'),child=require('node:child_process'),zlib=require('node:zlib');
const repo=path.resolve(__dirname,'../..'),dir=path.join(__dirname,'out');require('node:fs').mkdirSync(dir,{recursive:true});
const render=require(path.join(repo,'tools/side-review/render.cjs'));
const directions=['south','south-east','east','north-east','north','north-west','west','south-west'];
const descriptions={
 SH:'chibi pixel art boy, spiky red hair, tan skin, red hoodie, black cargo pants, red and white sneakers, crisp dark pixel outline, same proportions and palette as the input',
 IMP:'chibi pixel art man, gray side-parted hair, white shirt, dark gray vest, black trousers, black shoes, brass pocket watch, crisp dark pixel outline, same proportions and palette as the input',
 CF:'chibi pixel art person, purple wolf-cut hair, lavender half-sleeve shirt, blue-purple pants, dark purple shoes, holding a dark purple cane, crisp dark pixel outline, same proportions and palette as the input',
 ME:'chibi pixel art girl, navy police cap, dark blue bob hair, blue eyes, light blue uniform shirt, navy skirt, navy shoes, crisp dark pixel outline, same proportions and palette as the input',
 SP:'chibi pixel art girl, light brown low ponytail, round glasses, white lab coat over beige shirt, khaki pants, dark brown shoes, crisp dark pixel outline, same proportions and palette as the input',
 CO:'chibi pixel art boy, spiky orange hair, happy closed-eye smile, purple and orange striped scarf, white shirt, orange overalls, white sneakers, crisp dark pixel outline, same proportions and palette as the input',
 TW:'chibi pixel art girl, pink hair with long side braid, pink top, magenta long skirt, holding a small oil lamp, crisp dark pixel outline, same proportions and palette as the input',
 RI:'chibi pixel art person, fluffy curly blonde hair, sunflower earrings, yellow sunflower print shirt over white tee, yellow shorts, yellow sneakers, crisp dark pixel outline, same proportions and palette as the input'
};
let token,endpoint,session,protocol='2024-11-05',counter=0,state;
const stateFile=path.join(dir,'batch-state.json');
const text=r=>(r.content||[]).filter(c=>c.type==='text').map(c=>c.text).join('\n');
const redact=s=>String(s).split(token||'UNSET_SECRET').join('[REDACTED]');
async function save(){await fs.writeFile(stateFile,JSON.stringify(state,null,2));}
async function rpc(method,params={},notification=false){
 const id=++counter,headers={Authorization:'Bearer '+token,'Content-Type':'application/json',Accept:'application/json, text/event-stream','MCP-Protocol-Version':protocol};if(session)headers['Mcp-Session-Id']=session;
 const r=await fetch(endpoint,{method:'POST',headers,body:JSON.stringify({jsonrpc:'2.0',...(notification?{}:{id}),method,params})});
 if(r.headers.get('mcp-session-id'))session=r.headers.get('mcp-session-id');if(!r.ok)throw Error('PixelLab HTTP '+r.status);
 const raw=await r.text();if(!raw)return null;
 const messages=raw.trim().startsWith('{')?[JSON.parse(raw)]:raw.split('\n').filter(l=>l.startsWith('data: ')).map(l=>{try{return JSON.parse(l.slice(6));}catch{return null;}}).filter(Boolean);
 const msg=messages.find(m=>m.id===id)||messages[messages.length-1];if(msg?.error)throw Error(redact(JSON.stringify(msg.error)));return msg?.result;
}
async function call(name,args={}){const r=await rpc('tools/call',{name,arguments:args});if(r?.isError)throw Error(redact(text(r)));return r;}
async function fail(error){if(state){state.stopped=true;state.error=redact(error.message);await save();}throw Error(redact(error.message));}
async function balance(){const r=await call('get_balance');return {remaining:Number(text(r).match(/generations_remaining:\s*([\d.]+)/)?.[1]),used:Number(text(r).match(/generations_used:\s*([\d.]+)/)?.[1]),raw:text(r)};}
async function init(){
 const cfg=await fs.readFile(path.join(require('node:os').homedir(),'.codex','config.toml'),'utf8'),section=cfg.match(/^\[mcp_servers\.pixellab\]\s*\n([\s\S]*?)(?=^\[|$(?![\s\S]))/m)[1];
 endpoint=JSON.parse(section.match(/^url\s*=\s*(".*")/m)[1]);const name=JSON.parse(section.match(/^bearer_token_env_var\s*=\s*(".*")/m)[1]);
 token=child.execFileSync('powershell.exe',['-NoProfile','-Command','$n=[Console]::In.ReadToEnd();$v=[Environment]::GetEnvironmentVariable($n,"Process");if(!$v){$v=[Environment]::GetEnvironmentVariable($n,"User")};if(!$v){$v=[Environment]::GetEnvironmentVariable($n,"Machine")};[Console]::Write($v)'],{input:name,encoding:'utf8',windowsHide:true}).trim();if(!token)throw Error('Credential unavailable');
 const hello=await rpc('initialize',{protocolVersion:protocol,capabilities:{},clientInfo:{name:'codex-pixellab-batch',version:'1.0.0'}});protocol=hello.protocolVersion;await rpc('notifications/initialized',{},true);
 try{state=JSON.parse(await fs.readFile(stateFile,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;state={roles:Object.keys(descriptions),before:await balance(),results:{},stopped:false};await save();}
 if(state.stopped)throw Error('Batch stopped: '+state.error);
 return {before:state.before,results:state.results};
}
function current(){if(state.stopped)throw Error('Batch stopped');return state.roles.find(r=>state.results[r]?.status!=='completed');}
async function start(role){try{
 if(current()!==role)throw Error('Role order violation');if(state.results[role])throw Error('Already submitted; will not retry');
 render.png(render.api.decodeLayer(render.api.rolePortraits[role].pixels),path.join(dir,role+'-front.png'),1);
 const params={image_url:'data:image/png;base64,'+(await fs.readFile(path.join(dir,role+'-front.png'))).toString('base64'),direction:'south',no_background:true,seed:20261209,description:descriptions[role]};
 state.results[role]={status:'submitting',parameters:{...params,image_url:role+'-front.png (data URL omitted)'}};await save();
 const result=await call('rotate_image',params),body=text(result),job=body.match(/job_id:\s*([\w-]+)/)?.[1];if(!job)throw Error('No job id returned');
 state.results[role]={...state.results[role],status:'processing',job_id:job,submission:body};await save();return {role,job_id:job,submission:body};
 }catch(e){return fail(e);}}
async function wait(){try{if(!current())return {done:true};return text(await call('wait_for_jobs',{timeout_seconds:45,min_finished:1}));}catch(e){return fail(e);}}
// Decode only the RGBA8 PNG format verified in the successful PL workflow.
function decodePNG(b){const w=b.readUInt32BE(16),h=b.readUInt32BE(20);if(b.subarray(0,8).toString('hex')!=='89504e470d0a1a0a'||b[24]!==8||b[25]!==6||b[28]!==0)throw Error('Unexpected PNG format');const chunks=[];
 for(let p=8;p<b.length;){const n=b.readUInt32BE(p);if(b.subarray(p+4,p+8).toString()==='IDAT')chunks.push(b.subarray(p+8,p+8+n));p+=n+12;}
 const raw=zlib.inflateSync(Buffer.concat(chunks)),data=Buffer.alloc(w*h*4),stride=w*4;
 const paeth=(a,b,c)=>{const p=a+b-c,x=Math.abs(p-a),y=Math.abs(p-b),z=Math.abs(p-c);return x<=y&&x<=z?a:y<=z?b:c;};
 for(let y=0;y<h;y++){const f=raw[y*(stride+1)];for(let x=0;x<stride;x++){const i=y*stride+x,a=x>=4?data[i-4]:0,b=y?data[i-stride]:0,c=y&&x>=4?data[i-stride-4]:0,p=f===0?0:f===1?a:f===2?b:f===3?Math.floor((a+b)/2):f===4?paeth(a,b,c):NaN;if(!Number.isFinite(p))throw Error('PNG filter unsupported');data[i]=(raw[y*(stride+1)+1+x]+p)&255;}}
 const canvas=new render.Canvas(w,h);canvas.data.set(data);return canvas;
}
async function collect(role){try{
 if(current()!==role||state.results[role]?.status!=='processing')throw Error('Unexpected collection state');const job=state.results[role].job_id;
 const r=await call('get_image',{job_id:job}),body=text(r);if(!/status: completed/.test(body)){if(/status: (pending|processing)/.test(body))return {role,status:'processing'};throw Error('Unexpected job result: '+body);}
 const images=[];for(let i=0;i<directions.length;i++){
  const response=await fetch(new URL('/mcp/images/'+job+'/download?index='+i,endpoint),{headers:{Authorization:'Bearer '+token}});if(!response.ok)throw Error(role+' '+directions[i]+' download HTTP '+response.status);
  const bytes=Buffer.from(await response.arrayBuffer()),canvas=decodePNG(bytes);if(canvas.width!==128||canvas.height!==128)throw Error('Unexpected frame dimensions');
  await fs.writeFile(path.join(dir,role+'-rot-'+directions[i]+'.png'),bytes);images.push(canvas);
 }
 const preview=new render.Canvas(1024,128);images.forEach((c,i)=>preview.ctx.drawImage(c,i*128,0));render.png(preview,path.join(dir,role+'-rot-preview.png'),3);
 state.results[role]={...state.results[role],status:'completed',result:body,frames:images.length,charged_generations:Number(body.match(/charged:\s*([\d.]+)/)?.[1])};await save();return {role,status:'completed',frames:8,charged:state.results[role].charged_generations};
 }catch(e){return fail(e);}}
async function finish(){try{
 if(current())throw Error('Not all roles completed');const roles=['SH','IMP','CF','PL','ME','SP','CO','TW','RI'],out=new render.Canvas(128*3+24,128*9+12);
 out.ctx.fillStyle='#ddd8e6';out.ctx.fillRect(0,0,out.width,out.height);['S','W','N'].forEach((s,i)=>render.label(out,s,24+i*128+60,3));
 for(let row=0;row<roles.length;row++){render.label(out,roles[row],3,12+row*128+60);for(const [col,d]of ['south','west','north'].entries()){const c=decodePNG(await fs.readFile(path.join(dir,roles[row]+'-rot-'+d+'.png')));out.ctx.drawImage(c,24+col*128,12+row*128);}}
 render.png(out,path.join(dir,'ALL-rot-preview.png'),3);state.after=await balance();state.charged=Object.values(state.results).reduce((s,r)=>s+r.charged_generations,0);state.balanceDifference=state.before.remaining-state.after.remaining;state.finished=true;await save();return {charged:state.charged,balanceDifference:state.balanceDifference,remaining:state.after.remaining,roles};
 }catch(e){return fail(e);}}
module.exports={init,start,wait,collect,finish,balance};
