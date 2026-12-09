// 接續 Codex 的批次：用同一個 batch-rotate.cjs 跑完剩下的角色。
// 用法（PowerShell，在 資訊管理專案 資料夾）：node out\pixellab\run-rest.cjs
const B = require('./batch-rotate.cjs');
const fs = require('node:fs');
const path = require('node:path');
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  await B.init();
  const statePath = path.join(__dirname, 'out', 'batch-state.json');
  const readState = () => JSON.parse(fs.readFileSync(statePath, 'utf8'));
  for (;;) {
    const st = readState();
    const role = st.roles.find(r => st.results[r]?.status !== 'completed');
    if (!role) break;
    const status = st.results[role]?.status;
    if (!status) {
      console.log(`▶ ${role}：送出 rotate_image（扣 2 次）`);
      await B.start(role);
    } else if (status !== 'processing') {
      throw Error(`${role} 狀態異常（${status}），先停下來，請把 batch-state.json 給 Claude 看`);
    }
    // 等待完成並下載 8 個方向
    for (let i = 0; i < 20; i++) {
      await B.wait();
      const r = await B.collect(role);
      if (r.status === 'completed') { console.log(`✔ ${role} 完成`); break; }
      console.log(`… ${role} 還在生成，等一下`);
      await sleep(10000);
      if (i === 19) throw Error(`${role} 等太久，先停下來，重跑同一行指令即可接續`);
    }
  }
  const done = await B.finish();
  console.log('全部完成：', JSON.stringify(done));
  console.log('總覽圖：tools\\pixellab\\out\\ALL-rot-preview.png');
})().catch(e => { console.error('✘ 停止：', e.message); process.exit(1); });
