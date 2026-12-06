// ===== 破冰遊戲模組（Part C 負責：game/icebreaker.js）=====
(function () {
  // 示範資料中其他組員的「兩真一假」預設題庫（每人 3 句，fakeIndex 為假的那句索引）
  const DEFAULT_TRUTHS_LIE = {
    s01: { statements: ["我高中當過熱音社社長", "我每天早上都要喝一杯美式咖啡", "我曾經在便利商店打工過三年"], fakeIndex: 2 },
    s02: { statements: ["我寫程式一定要聽純音樂", "我養了兩隻橘貓", "我不敢吃香菜和苦瓜"], fakeIndex: 1 },
    s03: { statements: ["我最喜歡半夜突然想到新點子", "我曾經一個人去環島七天", "我對任何海鮮都會過敏"], fakeIndex: 2 },
    s04: { statements: ["我手機裡有超過五千張美食照", "我會彈烏克麗麗跟吉他", "我從來沒有熬夜趕過報告"], fakeIndex: 2 },
    s05: { statements: ["我的行事曆永遠排得滿滿的", "我曾經參加過全國程式競賽", "我最討厭按照計畫表做事"], fakeIndex: 2 },
    s06: { statements: ["我看簡報第一眼會先抓錯字", "我喜歡把所有筆記用顏色分類", "我買東西從來不看評價直接下單"], fakeIndex: 2 },
    s07: { statements: ["我做決定通常不超過十秒", "我喜歡打籃球跟慢跑", "我每次開會都喜歡慢慢拖到最後"], fakeIndex: 2 },
    s08: { statements: ["我超喜歡跟陌生人聊天交朋友", "我收藏了十幾家口袋咖啡廳", "我出門旅遊從來不查任何資料"], fakeIndex: 2 },
    s09: { statements: ["我對有興趣的技術會研究到半夜", "我喜歡組裝機械鍵盤", "我完全不喝任何含咖啡因的飲料"], fakeIndex: 2 },
    s10: { statements: ["我隨身都會帶一本塗鴉本", "我喜歡逛文創市集", "我最害怕跟大家一起腦力激盪"], fakeIndex: 2 }
  };

  // 後備題庫（若組員 id 不在上方對照表時使用）
  const FALLBACK_POOL = [
    { statements: ["我其實很喜歡吃路邊攤小吃", "我手機鬧鐘每天至少設五個", "我曾經去過南極看企鵝"], fakeIndex: 2 },
    { statements: ["我做報告前一定要先整理桌面", "我喜歡在雨天聽白噪音做事", "我從來不喝手搖飲料"], fakeIndex: 2 },
    { statements: ["我小時候學過鋼琴", "我喜歡看推理懸疑小說", "我每天晚上九點準時睡覺"], fakeIndex: 2 }
  ];

  // 將 3 句話隨機打亂順序，並同步更新假話的位置索引
  function buildShuffledQuiz(rawQuiz) {
    const items = rawQuiz.statements.map((text, idx) => ({
      text,
      isFake: idx === rawQuiz.fakeIndex
    }));
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = items[i];
      items[i] = items[j];
      items[j] = temp;
    }
    return {
      statements: items.map(item => item.text),
      fakeIndex: items.findIndex(item => item.isFake)
    };
  }

  // 取得角色名稱與特質描述
  function getRoleInfo(roleCode) {
    const roles = window.ROLES || {};
    if (Array.isArray(roles)) {
      return roles.find(r => r.id === roleCode || r.code === roleCode) || { name: roleCode, desc: "團隊裡不可或缺的夥伴" };
    }
    return roles[roleCode] || { name: roleCode, desc: "團隊裡不可或缺的夥伴" };
  }

  // 從題庫抓出該角色的描述句（用於第 2 關猜猜誰是誰）
  function getRoleClue(roleCode) {
    const info = getRoleInfo(roleCode);
    if (info && (info.summary || info.desc || info.strength)) {
      return info.summary || info.desc || info.strength;
    }
    const qs = window.QUESTIONS || [];
    for (const q of qs) {
      const opt = (q.options || []).find(o => o.role === roleCode);
      if (opt) return "在團隊中經常「" + opt.text + "」";
    }
    return "擁有獨特專長的組員";
  }

  // 掛載破冰遊戲到指定容器 el，members 為組員陣列（含 me），完成時呼叫 onDone()
  function mountIcebreaker(el, members, onDone) {
    const game = window.Game;
    const state = game.get();
    const list = Array.isArray(members) && members.length ? members : [{ id: "me", name: "你", roles: ["PL"] }];
    const teammates = list.filter(m => m.id !== "me");

    let stage = state.icebreakerDone ? 4 : 1; // 1:自我介紹 2:猜猜誰是誰 3:兩真一假 4:已完成收合
    let introIndex = 0;
    let guessIndex = 0;
    let guessFeedback = "";
    let jumpMemberId = "";
    let jumpUntil = 0;
    let myTruths = ["", "", ""];
    let myFakeIdx = 2;
    let lieStep = "input"; // "input" | "guess_teammate"
    let teammateFeedback = "";
    let frameId = null;

    // 每次出題都隨機打亂組員的兩真一假順序
    const sampleMate = teammates[0] || list[0];
    const rawSampleData = DEFAULT_TRUTHS_LIE[sampleMate.id] || FALLBACK_POOL[0];
    let sampleData = buildShuffledQuiz(rawSampleData);

    el.innerHTML = [
      '<article class="card icebreaker-box" style="background:#F6E7C1;border:2px solid #3B2615;color:#3B2615;padding:12px;margin-bottom:12px;">',
      '  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">',
      '    <strong style="font-size:16px;">🔥 團隊破冰挑戰</strong>',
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

    // 繪製舞台與小人動畫
    function drawStage() {
      const now = Date.now();
      ctx.fillStyle = "#8CC56B";
      ctx.fillRect(0, 0, 288, 84);
      // 木頭舞台
      ctx.fillStyle = "#6B3F24";
      ctx.fillRect(24, 54, 240, 22);
      ctx.fillStyle = "#A0643C";
      ctx.fillRect(26, 56, 236, 18);

      const walkFrame = Math.floor(now / 150) % 2;

      if (stage === 1) {
        // 第 1 關：目前輪到的組員站在舞台中央
        const active = list[introIndex] || list[0];
        const avatarFn = window.memberAvatar ? window.memberAvatar(active.id) : state.avatar;
        window.drawAvatar(ctx, avatarFn, 144, 62, 2.5, walkFrame, "down");
      } else {
        // 第 2、3 關：全員排排站，答對時對應小人跳起來
        list.forEach((m, idx) => {
          const x = Math.round(48 + (idx + 0.5) * (192 / list.length));
          const isJumping = m.id === jumpMemberId && now < jumpUntil;
          const jumpY = isJumping ? Math.round(Math.sin(((jumpUntil - now) / 500) * Math.PI) * 14) : 0;
          const avatarObj = window.memberAvatar ? window.memberAvatar(m.id) : state.avatar;
          window.drawAvatar(ctx, avatarObj, x, 62 - jumpY, 2, isJumping ? 1 : 0, "down");
        });
      }
      frameId = requestAnimationFrame(drawStage);
    }

    // 渲染各關卡互動介面
    function render() {
      if (stage === 4) {
        badge.textContent = "已完成";
        canvas.style.display = "none";
        body.innerHTML = [
          '<div style="display:flex;justify-content:space-between;align-items:center;">',
          '  <span style="font-size:13px;">✅ 破冰任務已完成！大家已經認識彼此囉。</span>',
          '  <button type="button" id="ib-replay" class="btn-secondary" style="font-size:12px;">重玩破冰</button>',
          '</div>'
        ].join("");
        body.querySelector("#ib-replay").onclick = () => {
          stage = 1;
          introIndex = 0;
          guessIndex = 0;
          guessFeedback = "";
          lieStep = "input";
          teammateFeedback = "";
          // 重玩時重新隨機洗牌兩真一假順序
          sampleData = buildShuffledQuiz(rawSampleData);
          canvas.style.display = "block";
          render();
        };
        return;
      }

      canvas.style.display = "block";

      // 【關卡 1：自我介紹】
      if (stage === 1) {
        badge.textContent = "第 1/3 關：輪流自我介紹";
        const cur = list[introIndex];
        const roleCodes = cur.roles || ["PL"];
        const roleLabels = roleCodes.map(c => getRoleInfo(c).name).join(" / ");
        const clue = getRoleClue(roleCodes[0]);
        body.innerHTML = [
          '<p style="margin:0 0 6px;font-weight:bold;">🎤 現在上台的是：' + cur.name + '（' + (introIndex + 1) + '/' + list.length + '）</p>',
          '<div style="background:#E3CC97;border:1px solid #3B2615;padding:8px;margin-bottom:8px;font-size:13px;">',
          '  <div>角色卡：<strong>' + roleLabels + '</strong></div>',
          '  <div style="margin-top:4px;">強項特色：' + clue + '</div>',
          '</div>',
          '<button type="button" id="ib-next-intro" class="btn-primary" style="width:100%;">',
          introIndex < list.length - 1 ? "下一位組員上台 ▶" : "自我介紹完成，進入第 2 關 ▶",
          '</button>'
        ].join("");
        body.querySelector("#ib-next-intro").onclick = () => {
          if (introIndex < list.length - 1) {
            introIndex++;
          } else {
            stage = 2;
            guessIndex = 0;
            guessFeedback = "";
          }
          render();
        };
        return;
      }

      // 【關卡 2：猜猜誰是誰】
      if (stage === 2) {
        badge.textContent = "第 2/3 關：猜猜誰是誰";
        const quizPool = teammates.length ? teammates : list;
        const target = quizPool[guessIndex % quizPool.length];
        const clue = getRoleClue((target.roles || ["PL"])[0]);

        const btnsHtml = list.map(m =>
          '<button type="button" class="btn-secondary ib-guess-btn" data-id="' + m.id + '" style="margin:2px;">' + m.name + '</button>'
        ).join("");

        body.innerHTML = [
          '<p style="margin:0 0 6px;font-size:13px;">題目 ' + (guessIndex + 1) + '/' + Math.min(2, quizPool.length) + '：哪位組員的特質是「<strong>' + clue + '</strong>」？</p>',
          '<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px;">' + btnsHtml + '</div>',
          guessFeedback ? '<p style="margin:4px 0 0;font-size:13px;font-weight:bold;">' + guessFeedback + '</p>' : ''
        ].join("");

        body.querySelectorAll(".ib-guess-btn").forEach(btn => {
          btn.onclick = () => {
            if (btn.dataset.id === target.id) {
              jumpMemberId = target.id;
              jumpUntil = Date.now() + 500;
              guessFeedback = "🎉 答對了！就是 " + target.name + "！";
              render();
              setTimeout(() => {
                if (guessIndex + 1 < Math.min(2, quizPool.length)) {
                  guessIndex++;
                  guessFeedback = "";
                } else {
                  stage = 3;
                }
                render();
              }, 700);
            } else {
              guessFeedback = "❌ 不太對喔，再猜猜看！";
              render();
            }
          };
        });
        return;
      }

      // 【關卡 3：兩真一假】
      if (stage === 3) {
        badge.textContent = "第 3/3 關：兩真一假";
        if (lieStep === "input") {
          body.innerHTML = [
            '<p style="margin:0 0 6px;font-size:13px;">先寫下關於你的 <strong>2 句真話＋1 句假話</strong>，並勾選哪一句是假的：</p>',
            [0, 1, 2].map(i => (
              '<div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">' +
              '  <input type="radio" name="ib-fake" value="' + i + '" ' + (myFakeIdx === i ? "checked" : "") + ' aria-label="第' + (i + 1) + '句為假">' +
              '  <input type="text" class="ib-stmt" data-idx="' + i + '" value="' + myTruths[i].replace(/"/g, "&quot;") + '" placeholder="輸入第 ' + (i + 1) + ' 句關於自己的話..." style="flex:1;padding:4px;">' +
              '</div>'
            )).join(""),
            '<p id="ib-lie-err" style="color:#E05A47;font-size:12px;margin:2px 0;"></p>',
            '<button type="button" id="ib-submit-lie" class="btn-primary" style="width:100%;margin-top:4px;">送出並猜組員的假話 ▶</button>'
          ].join("");

          body.querySelectorAll('input[name="ib-fake"]').forEach(r => {
            r.onchange = () => { myFakeIdx = Number(r.value); };
          });
          body.querySelectorAll(".ib-stmt").forEach(inp => {
            inp.oninput = () => { myTruths[Number(inp.dataset.idx)] = inp.value; };
          });
          body.querySelector("#ib-submit-lie").onclick = () => {
            if (myTruths.some(t => !t.trim())) {
              body.querySelector("#ib-lie-err").textContent = "請把三句話都填寫完整喔！";
              return;
            }
            // 進入猜組員假話前，再次確保選項已隨機打亂
            sampleData = buildShuffledQuiz(rawSampleData);
            lieStep = "guess_teammate";
            render();
          };
        } else {
          // 猜組員的兩真一假
          const optsHtml = sampleData.statements.map((stmt, idx) => (
            '<button type="button" class="btn-secondary ib-mate-opt" data-idx="' + idx + '" style="display:block;width:100%;text-align:left;margin-bottom:4px;padding:6px;">' +
            (idx + 1) + '. ' + stmt +
            '</button>'
          )).join("");

          body.innerHTML = [
            '<p style="margin:0 0 6px;font-size:13px;">換你猜猜看！<strong>' + sampleMate.name + '</strong> 說了這三句話，哪一句是「假的」？</p>',
            optsHtml,
            teammateFeedback ? '<p style="margin:4px 0 0;font-size:13px;font-weight:bold;">' + teammateFeedback + '</p>' : ''
          ].join("");

          body.querySelectorAll(".ib-mate-opt").forEach(btn => {
            btn.onclick = () => {
              const picked = Number(btn.dataset.idx);
              if (picked === sampleData.fakeIndex) {
                jumpMemberId = sampleMate.id;
                jumpUntil = Date.now() + 500;
                teammateFeedback = "🎊 猜對了！破冰挑戰全部完成！";
                render();
                setTimeout(() => {
                  state.icebreakerDone = true;
                  game.save();
                  game.reward("icebreakerDone", null, true);
                  stage = 4;
                  render();
                  if (typeof onDone === "function") onDone();
                }, 800);
              } else {
                teammateFeedback = "🤔 這句是真的喔，再猜另一句！";
                render();
              }
            };
          });
        }
      }
    }

    render();
    frameId = requestAnimationFrame(drawStage);

    return function cleanup() {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }

  window.mountIcebreaker = mountIcebreaker;
})();