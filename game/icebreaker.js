// ===== 破冰遊戲模組（Part C 負責：game/icebreaker.js）=====
// 30 秒「兩真一假」小問答：題目全部由本組真實的角色資料產生，一個人也能玩完；
// 問答結束後才顯示全組的角色介紹框，按下按鈕才算完成破冰。
(function () {
  const QUIZ_SECONDS = 30;   // 問答總時間
  const QUESTION_COUNT = 3;  // 題數
  const NEXT_DELAY = 900;    // 作答後停留多久換下一題（毫秒）

  // 讀取角色資料；找不到時回傳只有代碼的後備物件
  function getRoleInfo(roleCode) {
    const roles = Array.isArray(window.ROLES) ? window.ROLES : [];
    return roles.find(r => r.id === roleCode) || { id: roleCode, name: roleCode, short: "", desc: "團隊裡不可或缺的夥伴" };
  }

  // 跳脫畫面文字中的 HTML 特殊字元
  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  }

  // 洗牌陣列（破冰遊戲允許使用亂數）
  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  // 從陣列隨機取一個
  function pick(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  // 組員的主要角色代碼
  function mainRole(member) {
    return (member.roles && member.roles[0]) || member.primary_role || "PL";
  }

  // 組合一題：兩句真話＋一句假話，打亂後記下假話位置
  function makeQuestion(truths, lie, aboutId) {
    const items = shuffle(truths.map(text => ({ text, fake: false })).concat([{ text: lie, fake: true }]));
    return { statements: items.map(i => i.text), fakeIndex: items.findIndex(i => i.fake), aboutId };
  }

  // 題型 A：關於組員角色的兩真一假（需要至少 3 位組員）
  function memberRoleQuestion(list) {
    const picked = shuffle(list).slice(0, 3);
    const liar = picked[2];
    const allRoles = (window.ROLES || []).map(r => r.id);
    const wrongRoles = allRoles.filter(id => !(liar.roles || [mainRole(liar)]).includes(id));
    if (!wrongRoles.length) return null;
    const truths = picked.slice(0, 2).map(m => m.name + " 的主要角色是「" + getRoleInfo(mainRole(m)).name + "」");
    const lie = liar.name + " 的主要角色是「" + getRoleInfo(pick(wrongRoles)).name + "」";
    return makeQuestion(truths, lie, liar.id);
  }

  // 題型 B：角色特長的兩真一假（優先用本組有的角色，假話把特長配錯角色）
  function roleTraitQuestion(list) {
    const roles = window.ROLES || [];
    if (roles.length < 4) return null;
    const teamIds = shuffle(Array.from(new Set(list.map(mainRole))));
    const otherIds = shuffle(roles.map(r => r.id).filter(id => !teamIds.includes(id)));
    const ids = teamIds.concat(otherIds).slice(0, 3);
    const lieIdx = Math.floor(Math.random() * 3);
    const lieRoleId = ids[lieIdx];
    const wrongTrait = pick(roles.filter(r => !ids.includes(r.id))).short;
    const owner = id => list.find(m => mainRole(m) === id);
    // 同一種句型：有組員就寫「誰是某角色，擅長…」，否則只寫角色
    const say = (id, trait) => {
      const who = owner(id);
      return (who ? who.name + " 是「" + getRoleInfo(id).name + "」，" : "「" + getRoleInfo(id).name + "」") + "擅長" + trait;
    };
    const truths = ids.filter((id, i) => i !== lieIdx).map(id => say(id, getRoleInfo(id).short));
    return makeQuestion(truths, say(lieRoleId, wrongTrait), (owner(lieRoleId) || {}).id || "");
  }

  // 產生本次的題目：先出組員角色題，不夠就用角色特長題補滿
  function buildQuestions(list) {
    const questions = [];
    if (list.length >= 3) {
      const q = memberRoleQuestion(list);
      if (q) questions.push(q);
    }
    let guard = 0;
    while (questions.length < QUESTION_COUNT && guard++ < 20) {
      const q = roleTraitQuestion(list);
      if (q && !questions.some(old => old.statements.join() === q.statements.join())) questions.push(q);
    }
    return questions;
  }

  // 掛載破冰遊戲到指定容器 el，members 為組員陣列（含 me），完成時呼叫 onDone()
  function mountIcebreaker(el, members, onDone) {
    const game = window.Game;
    const state = game.get();
    const list = Array.isArray(members) && members.length ? members : [{ id: "me", name: "你", roles: ["PL"] }];

    let stage = state.icebreakerDone ? "done" : "ready"; // ready → quiz → roles → done
    let questions = [];
    let qIndex = 0;
    let score = 0;
    let answered = -1;      // 這題按了哪個選項，-1 表示還沒作答
    let deadline = 0;
    let timerId = null;
    let nextId = null;
    let jumpMemberId = "";
    let jumpUntil = 0;
    let frameId = null;

    el.innerHTML = [
      '<article class="card icebreaker-box" style="background:#F6E7C1;border:2px solid #3B2615;color:#3B2615;padding:12px;margin-bottom:12px;">',
      '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">',
      '    <strong style="font-size:16px;">🔥 30 秒破冰問答</strong>',
      '    <span id="ib-badge" style="font-size:12px;background:#E3CC97;padding:2px 6px;border:1px solid #3B2615;"></span>',
      '  </div>',
      '  <canvas id="ib-canvas" width="288" height="84" style="width:100%;image-rendering:pixelated;border:2px solid #3B2615;background:#8CC56B;display:block;margin-bottom:8px;"></canvas>',
      '  <div id="ib-body"></div>',
      '</article>'
    ].join("");

    const badge = el.querySelector("#ib-badge");
    const canvas = el.querySelector("#ib-canvas");
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    const body = el.querySelector("#ib-body");

    // 取得組員小人造型
    function avatarOf(id) {
      return window.memberAvatar ? window.memberAvatar(id) : state.avatar;
    }

    // 繪製舞台：全員排排站，答對時相關組員跳起來；問答中上方顯示倒數條
    function drawStage() {
      const now = Date.now();
      ctx.fillStyle = "#8CC56B";
      ctx.fillRect(0, 0, 288, 84);
      ctx.fillStyle = "#6B3F24";
      ctx.fillRect(24, 54, 240, 22);
      ctx.fillStyle = "#A0643C";
      ctx.fillRect(26, 56, 236, 18);

      if (stage === "quiz") {
        const left = Math.max(0, deadline - now) / (QUIZ_SECONDS * 1000);
        ctx.fillStyle = "#3B2615";
        ctx.fillRect(8, 6, 272, 8);
        ctx.fillStyle = left > 0.33 ? "#F2C94C" : "#E05A47";
        ctx.fillRect(10, 8, Math.round(268 * left), 4);
      }

      list.forEach((m, idx) => {
        const x = Math.round(48 + (idx + 0.5) * (192 / list.length));
        const isJumping = (m.id === jumpMemberId || jumpMemberId === "*") && now < jumpUntil;
        const jumpY = isJumping ? Math.round(Math.sin(((jumpUntil - now) / 500) * Math.PI) * 14) : 0;
        window.drawAvatar(ctx, avatarOf(m.id), x, 62 - jumpY, 2, isJumping ? 1 : 0, "down");
      });
      frameId = requestAnimationFrame(drawStage);
    }

    // 讓某位組員（或 "*" 全員）跳一下
    function jump(id) {
      jumpMemberId = id;
      jumpUntil = Date.now() + 500;
    }

    // 停止倒數與換題計時器
    function stopTimers() {
      if (timerId) clearInterval(timerId);
      if (nextId) clearTimeout(nextId);
      timerId = null;
      nextId = null;
    }

    // 開始 30 秒問答
    function startQuiz() {
      stopTimers();
      questions = buildQuestions(list);
      qIndex = 0;
      score = 0;
      answered = -1;
      deadline = Date.now() + QUIZ_SECONDS * 1000;
      stage = "quiz";
      timerId = setInterval(() => {
        const sec = el.querySelector("#ib-sec");
        const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        if (sec) sec.textContent = left;
        if (left <= 0) finishQuiz();
      }, 250);
      render();
    }

    // 問答結束（答完或時間到），進入角色介紹框
    function finishQuiz() {
      stopTimers();
      stage = "roles";
      jump("*");
      render();
    }

    // 處理作答：答對加分，不論對錯都顯示答案後換下一題
    function answer(idx) {
      if (answered >= 0 || stage !== "quiz") return;
      const q = questions[qIndex];
      answered = idx;
      if (idx === q.fakeIndex) {
        score++;
        jump(q.aboutId || "*");
      }
      render();
      nextId = setTimeout(() => {
        nextId = null;
        if (qIndex + 1 < questions.length) {
          qIndex++;
          answered = -1;
          render();
        } else {
          finishQuiz();
        }
      }, NEXT_DELAY);
    }

    // 完成破冰：保存紀錄、發金幣並通知整合層
    function complete() {
      state.icebreakerDone = true;
      game.save();
      game.reward("icebreakerDone", null, true);
      stage = "done";
      render();
      if (typeof onDone === "function") onDone();
    }

    // 角色介紹框：列出每位組員的小人、角色與擅長的事
    function rolesHtml() {
      return list.map(m => {
        const r = getRoleInfo(mainRole(m));
        const subs = (m.roles || []).slice(1).map(c => getRoleInfo(c).name).join("、");
        return [
          '<div style="display:flex;gap:8px;align-items:flex-start;background:#E3CC97;border:1px solid #3B2615;padding:6px;">',
          '  <canvas class="ib-face" data-id="' + esc(m.id) + '" width="32" height="32" style="width:40px;height:40px;image-rendering:pixelated;flex:none;background:#F6E7C1;border:1px solid #3B2615;"></canvas>',
          '  <div style="font-size:13px;line-height:1.45;">',
          '    <strong>' + esc(m.name) + (m.id === "me" ? "（你）" : "") + '</strong>：' + esc(r.name) + (subs ? '<span style="font-size:12px;">（次要：' + esc(subs) + '）</span>' : ''),
          '    <div>' + esc(r.desc) + '</div>',
          '  </div>',
          '</div>'
        ].join("");
      }).join("");
    }

    // 在角色介紹框中畫出每位組員的小人頭像
    function drawFaces() {
      body.querySelectorAll(".ib-face").forEach(c => {
        const fctx = c.getContext("2d");
        fctx.imageSmoothingEnabled = false;
        window.drawAvatar(fctx, avatarOf(c.dataset.id), 16, 32, 2, 0, "down");
      });
    }

    // 依目前階段渲染互動介面
    function render() {
      if (stage === "done") {
        badge.textContent = "已完成";
        canvas.style.display = "none";
        body.innerHTML = [
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">',
          '  <span style="font-size:13px;">✅ 破冰完成！大家的角色都認識了。</span>',
          '  <button type="button" id="ib-replay" class="btn-secondary" style="font-size:12px;">再玩一次</button>',
          '</div>'
        ].join("");
        body.querySelector("#ib-replay").onclick = startQuiz;
        return;
      }

      canvas.style.display = "block";

      if (stage === "ready") {
        badge.textContent = "約 30 秒";
        body.innerHTML = [
          '<p style="margin:0 0 6px;font-size:13px;">每題有三句關於本組角色的話，<strong>兩句是真的、一句是假的</strong>，30 秒內找出 ' + QUESTION_COUNT + ' 句假話！</p>',
          '<p style="margin:0 0 8px;font-size:12px;">題目來自大家的測驗結果，玩完會看到全組的角色介紹。</p>',
          '<button type="button" id="ib-start" class="btn-primary" style="width:100%;">開始問答 ▶</button>'
        ].join("");
        body.querySelector("#ib-start").onclick = startQuiz;
        return;
      }

      if (stage === "quiz") {
        const q = questions[qIndex];
        const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        badge.innerHTML = "第 " + (qIndex + 1) + "/" + questions.length + " 題 ・ 剩 <span id=\"ib-sec\">" + left + "</span> 秒";
        const optsHtml = q.statements.map((stmt, idx) => {
          let mark = "";
          if (answered >= 0 && idx === q.fakeIndex) mark = " ✗ 假話";
          else if (answered === idx) mark = " （這句是真的）";
          return '<button type="button" class="btn-secondary ib-opt" data-idx="' + idx + '"' + (answered >= 0 ? " disabled" : "") +
            ' style="display:block;width:100%;text-align:left;margin-bottom:4px;padding:6px;' + (answered >= 0 && idx === q.fakeIndex ? "font-weight:bold;" : "") + '">' +
            (idx + 1) + ". " + esc(stmt) + mark + "</button>";
        }).join("");
        let feedback = "";
        if (answered >= 0) feedback = answered === q.fakeIndex ? "🎉 答對了！" : "🤔 差一點，粗體那句才是假的";
        body.innerHTML = [
          '<p style="margin:0 0 6px;font-size:13px;">哪一句是<strong>假的</strong>？</p>',
          optsHtml,
          '<p style="margin:4px 0 0;font-size:13px;font-weight:bold;min-height:18px;">' + feedback + '</p>'
        ].join("");
        body.querySelectorAll(".ib-opt").forEach(btn => {
          btn.onclick = () => answer(Number(btn.dataset.idx));
        });
        return;
      }

      if (stage === "roles") {
        badge.textContent = "答對 " + score + "/" + questions.length;
        body.innerHTML = [
          '<p style="margin:0 0 6px;font-size:13px;font-weight:bold;">👥 本組角色介紹：分工時依照每個人擅長的事認領任務</p>',
          '<div style="display:grid;gap:4px;margin-bottom:8px;">' + rolesHtml() + '</div>',
          '<button type="button" id="ib-finish" class="btn-primary" style="width:100%;">認識大家了，開始分工 ▶</button>'
        ].join("");
        drawFaces();
        body.querySelector("#ib-finish").onclick = complete;
      }
    }

    render();
    frameId = requestAnimationFrame(drawStage);

    return function cleanup() {
      stopTimers();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }

  window.mountIcebreaker = mountIcebreaker;
})();
