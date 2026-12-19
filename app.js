(() => {
  const lessons = window.LESSON_WORDS;
  const themes = ["나와 학교", "맛있는 음식", "꿈과 미래", "안전한 생활", "예술과 표현", "문화와 공연", "지구와 환경", "이야기와 도전"];
  const icons = ["✦", "◒", "✧", "⌁", "◉", "♫", "♧", "❋"];
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]));
  let activeLesson = 1;
  let activeBatch = 0;
  let roundWords = [];
  let matched = new Set();
  let selectedEnglish = null;
  let selectedMeaning = null;
  let locked = false;

  document.title = "보카블룸 — 중학교 1학년 영어 어휘";
  const style = document.createElement("style");
  style.textContent = `
    body{background:#f3f6ee}
    .garden-app{min-height:100vh;color:#20372a}
    .garden-shell{max-width:1120px;margin:0 auto;padding:22px 34px 48px}
    .garden-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:36px}
    .garden-brand{display:flex;align-items:center;gap:11px;border:0;background:none;padding:0;color:#244b37;cursor:pointer;text-align:left}
    .garden-logo{width:42px;height:42px;border-radius:15px;background:#244b37;color:#d4f28e;display:grid;place-items:center;font-size:24px;box-shadow:0 5px 12px #244b3720}
    .garden-brand-name{font-family:Georgia,"Noto Serif KR",serif;font-size:22px;font-weight:800;letter-spacing:-.06em}
    .garden-brand-sub{display:block;font:700 9px/1.4 Inter,system-ui,sans-serif;letter-spacing:.19em;color:#859183;margin-top:2px}
    .garden-grade{background:#e7eee1;color:#60715f;border-radius:99px;padding:9px 14px;font-size:12px;font-weight:750;letter-spacing:.04em}
    .garden-hero{position:relative;overflow:hidden;border-radius:28px;background:#244b37;color:white;padding:clamp(28px,5vw,56px);margin-bottom:29px;box-shadow:0 15px 35px #264b3717}
    .garden-hero:after{content:"";position:absolute;width:300px;height:300px;border:1px solid #ffffff18;border-radius:50%;right:-57px;top:-132px;box-shadow:0 0 0 28px #ffffff08,0 0 0 58px #ffffff06}
    .garden-kicker{position:relative;z-index:1;color:#c5e397;font-size:11px;font-weight:850;letter-spacing:.18em;margin-bottom:14px}
    .garden-hero h1{position:relative;z-index:1;font:700 clamp(35px,6vw,58px)/1.13 Georgia,"Noto Serif KR",serif;letter-spacing:-.065em;margin:0;max-width:680px}
    .garden-hero h1 span{color:#d5f293}
    .garden-hero p{position:relative;z-index:1;color:#d1ded3;font-size:15px;line-height:1.75;margin:17px 0 0;max-width:500px}
    .garden-section-head{display:flex;justify-content:space-between;align-items:end;gap:16px;margin:31px 2px 15px}
    .garden-section-head h2{font-size:20px;letter-spacing:-.04em;margin:0;color:#293e30}
    .garden-section-head p{font-size:13px;color:#7b887e;margin:5px 0 0}
    .garden-total{font-size:12px;color:#627565;font-weight:750;background:#e9efe4;padding:8px 12px;border-radius:99px;white-space:nowrap}
    .garden-unit-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:13px}
    .garden-unit{position:relative;min-height:172px;border:1px solid #e2e9de;border-radius:19px;background:#fff;padding:17px 17px 16px;text-align:left;cursor:pointer;color:#263d2f;box-shadow:0 5px 15px #293d2b08;transition:transform .2s,border-color .2s,box-shadow .2s;overflow:hidden}
    .garden-unit:hover{transform:translateY(-3px);border-color:#b8cda9;box-shadow:0 12px 24px #293d2b10}
    .garden-unit:focus-visible,.garden-btn:focus-visible,.garden-card:focus-visible{outline:3px solid #82ad57;outline-offset:3px}
    .garden-unit-number{display:flex;justify-content:space-between;align-items:center;color:#829079;font-size:11px;font-weight:850;letter-spacing:.12em}
    .garden-unit-icon{width:32px;height:32px;background:#eff5e8;color:#5b8242;border-radius:11px;display:grid;place-items:center;font-size:16px;letter-spacing:0}
    .garden-unit h3{font-size:19px;letter-spacing:-.045em;margin:13px 0 3px}
    .garden-unit-theme{font-size:12px;color:#758277;margin:0}
    .garden-unit-count{position:absolute;bottom:15px;left:17px;display:flex;align-items:center;gap:6px;color:#78905d;font-size:11px;font-weight:750}
    .garden-unit-count:before{content:"";width:6px;height:6px;border-radius:50%;background:#a8cc72}
    .garden-footer{text-align:center;color:#9aa49b;font-size:11px;margin-top:28px}
    .garden-game-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 20px}
    .garden-back,.garden-btn{height:44px;border:1px solid #d7e1d2;border-radius:13px;background:white;color:#3c5a46;padding:0 15px;display:inline-flex;align-items:center;justify-content:center;gap:8px;font-size:13px;font-weight:750;cursor:pointer;transition:background .15s,transform .15s}
    .garden-back:hover,.garden-btn:hover{background:#f7faf4}.garden-btn:active,.garden-back:active{transform:scale(.97)}
    .garden-current{font-size:12px;color:#647466;font-weight:750;background:#e7eee1;border-radius:99px;padding:9px 13px}
    .garden-title-row{display:flex;justify-content:space-between;align-items:end;gap:14px;margin:0 1px 20px}
    .garden-title-row h1{font:700 clamp(32px,5vw,46px)/1.12 Georgia,"Noto Serif KR",serif;letter-spacing:-.06em;margin:0;color:#213c2d}
    .garden-title-row h1 span{color:#7d9c50}
    .garden-title-row p{font-size:14px;color:#768277;line-height:1.6;margin:8px 0 0}
    .garden-reset{flex:none}
    .garden-progress{background:white;border:1px solid #e4eae0;border-radius:18px;padding:16px 20px;margin-bottom:18px;box-shadow:0 7px 18px #293d2b08}
    .garden-progress-top,.garden-progress-bottom{display:flex;justify-content:space-between;align-items:center;gap:12px}
    .garden-progress-top{font-size:13px;font-weight:800;color:#405445;margin-bottom:10px}
    .garden-progress-top strong{font-size:19px;color:#254b38}
    .garden-progress-track{height:8px;border-radius:99px;background:#edf1e9;overflow:hidden}
    .garden-progress-fill{height:100%;background:linear-gradient(90deg,#c6e987,#76a84b);border-radius:inherit;transition:width .3s}
    .garden-progress-bottom{font-size:11px;color:#849087;font-weight:700;margin-top:9px}
    .garden-instruction{font-size:13px;color:#69776c;margin:0 0 12px;display:flex;align-items:center;gap:9px}
    .garden-instruction b{display:grid;place-items:center;width:23px;height:23px;flex:none;border-radius:50%;background:#e4eddc;color:#5a7b45}
    .garden-board{display:grid;grid-template-columns:1fr 1fr;gap:15px}
    .garden-column{border:1px solid #e2e9de;background:#ffffff9c;border-radius:18px;padding:13px}
    .garden-column-title{display:flex;justify-content:space-between;align-items:center;color:#728174;font-size:10px;letter-spacing:.13em;font-weight:850;padding:2px 4px 10px}
    .garden-column-title span:last-child{letter-spacing:0;font-size:11px;color:#9aa69b}
    .garden-card-list{display:grid;gap:8px}
    .garden-card{width:100%;min-height:54px;border:1.5px solid #e2e9df;border-radius:13px;background:#fff;padding:10px 12px;text-align:left;display:flex;justify-content:space-between;align-items:center;gap:8px;color:#294334;cursor:pointer;transition:transform .14s,border-color .14s,background .14s,box-shadow .14s}
    .garden-card:hover:not(:disabled){transform:translateY(-1px);border-color:#a9c58f;box-shadow:0 4px 10px #263c2b0c}
    .garden-card:active:not(:disabled){transform:scale(.99)}
    .garden-card-word{font-size:15px;font-weight:750;line-height:1.4;letter-spacing:-.025em}
    .garden-card.meaning .garden-card-word{font-size:13px;font-weight:650}
    .garden-card-num{color:#a0aba0;font-size:10px;font-weight:800;flex:none}
    .garden-card.selected{background:#f2f8e8;border-color:#8ab85e;box-shadow:0 0 0 3px #a6ce7228}
    .garden-card.correct{background:#eaf4e1;border-color:#a5c783;color:#3d6237;cursor:default}
    .garden-card.wrong{background:#fff0ed;border-color:#e3a198;color:#9d3832;animation:gardenNudge .22s ease-in-out 2}
    .garden-card:disabled{opacity:1}
    .garden-feedback{min-height:28px;padding:10px 4px 0;color:#607460;font-size:12px;font-weight:700}
    .garden-feedback.error{color:#b94343}
    .garden-finish{max-width:650px;margin:30px auto;text-align:center;border:1px solid #e2e9de;background:white;border-radius:24px;padding:clamp(25px,5vw,48px);box-shadow:0 12px 28px #293d2b0c}
    .garden-finish-icon{width:68px;height:68px;border-radius:23px;background:#e9f3df;color:#568144;display:grid;place-items:center;font-size:30px;margin:0 auto 17px}
    .garden-finish h2{font:700 30px/1.3 Georgia,"Noto Serif KR",serif;letter-spacing:-.055em;margin:0;color:#254231}
    .garden-finish p{color:#728074;font-size:14px;line-height:1.75;max-width:440px;margin:10px auto 20px}
    .garden-stats{display:flex;justify-content:center;gap:10px;margin:19px 0 23px}
    .garden-stat{background:#f1f5ed;border-radius:13px;padding:11px 17px;color:#68796b;font-size:11px;font-weight:700}
    .garden-stat strong{display:block;color:#31513b;font-size:19px;margin-bottom:2px}
    .garden-primary{min-height:48px;border:0;background:#254b37;color:white;border-radius:13px;padding:0 19px;font-weight:800;font-size:13px}
    .garden-primary:hover{background:#326347;color:#fff}
    .garden-finish-actions{display:flex;justify-content:center;gap:9px;flex-wrap:wrap}
    .garden-print{display:none}
    @keyframes gardenNudge{25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
    @media(max-width:760px){.garden-shell{padding:18px 18px 36px}.garden-unit-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.garden-unit{min-height:160px;padding:15px}.garden-unit-count{left:15px}.garden-hero{border-radius:22px}.garden-top{margin-bottom:26px}}
    @media(max-width:520px){.garden-shell{padding:14px 13px 30px}.garden-grade{font-size:10px;padding:8px 10px}.garden-brand-name{font-size:19px}.garden-hero{padding:27px 23px;margin-bottom:22px}.garden-hero p{font-size:13px}.garden-section-head{margin-top:25px}.garden-section-head h2{font-size:18px}.garden-unit{min-height:151px;border-radius:16px;padding:13px}.garden-unit h3{font-size:17px;margin-top:11px}.garden-unit-count{left:13px;bottom:13px;font-size:10px}.garden-unit-icon{width:29px;height:29px}.garden-game-head{margin-bottom:20px}.garden-back,.garden-btn{height:41px;padding:0 11px;font-size:12px}.garden-title-row{align-items:start;flex-direction:column}.garden-reset{align-self:start}.garden-progress{padding:14px;border-radius:15px}.garden-board{gap:7px}.garden-column{padding:8px;border-radius:14px}.garden-column-title{font-size:9px;padding:2px 3px 8px}.garden-card-list{gap:7px}.garden-card{min-height:54px;padding:8px 8px;border-radius:11px}.garden-card-word{font-size:13px}.garden-card.meaning .garden-card-word{font-size:11px}.garden-card-num{font-size:9px}.garden-instruction{font-size:12px;line-height:1.5;align-items:flex-start}.garden-finish h2{font-size:25px}}
    @media(max-width:360px){.garden-shell{padding-inline:9px}.garden-unit-grid{gap:8px}.garden-unit{padding:11px}.garden-unit-count{left:11px}.garden-card{padding:7px 6px}.garden-card-word{font-size:12px}.garden-card.meaning .garden-card-word{font-size:10px}}
    @media(prefers-reduced-motion:reduce){.garden-app *{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}
    @media print{body{background:#fff!important}.garden-app{display:none!important}.garden-print{display:block!important;padding:0 7mm;color:#17231b;font-family:Arial,"Noto Sans KR",sans-serif}.garden-print-head{display:flex;justify-content:space-between;align-items:end;border-bottom:2px solid #31553e;padding:0 0 10px;margin-bottom:15px}.garden-print-head h1{font-size:21px;margin:0 0 4px}.garden-print-head p{font-size:10px;color:#56665a;margin:0}.garden-print-name{font-size:11px;color:#45564a}.garden-print table{width:100%;border-collapse:collapse;font-size:11px}.garden-print th,.garden-print td{border:1px solid #aab8ac;padding:6px 8px;text-align:left}.garden-print th{background:#eaf1e7;color:#274832}.garden-print td:first-child{width:30px;text-align:center;color:#617163}.garden-print td:nth-child(2){font-weight:700;width:36%}.garden-print-foot{margin-top:12px;font-size:9px;color:#6d7d70;text-align:right}@page{size:A4;margin:13mm}}
    body{background:#fffaf6}
    .garden-app{color:#493843}
    .garden-top{margin-bottom:30px}
    .garden-brand{color:#663f50}
    .garden-logo{background:#f6b4c2;color:#fffaf2;box-shadow:0 5px 12px #e994a328}
    .garden-brand-sub{color:#aa8790}
    .garden-top-actions{display:flex;align-items:center;gap:8px}
    .garden-top-btn{height:42px;border:1px solid #f0dce0;border-radius:13px;background:#fff;color:#674b56;padding:0 13px;display:inline-flex;align-items:center;justify-content:center;gap:7px;font-size:12px;font-weight:800;cursor:pointer;transition:background .15s,transform .15s,border-color .15s}
    .garden-top-btn:hover:not(:disabled){background:#fff0f3;border-color:#e9b8c4}
    .garden-top-btn:active:not(:disabled){transform:scale(.97)}
    .garden-top-btn svg{width:16px;height:16px}
    .garden-top-btn:disabled{opacity:.55;cursor:not-allowed;background:#fffdf7}
    .garden-notice{position:fixed;z-index:20;top:78px;left:50%;transform:translate(-50%,-8px);width:max-content;max-width:calc(100vw - 28px);padding:12px 17px;border:1px solid #f0d27c;border-radius:14px;background:#fff8dc;color:#6f5424;font-size:13px;font-weight:750;line-height:1.5;box-shadow:0 10px 28px #60472620;opacity:0;visibility:hidden;transition:opacity .18s,transform .18s,visibility .18s}
    .garden-notice.visible{opacity:1;visibility:visible;transform:translate(-50%,0)}
    .garden-grade{background:#fff2c6;color:#78612d}
    .garden-hero{background:#ffe9ed;color:#563c47;box-shadow:0 15px 35px #c87c8f18}
    .garden-hero:after{border-color:#df9aab30;box-shadow:0 0 0 28px #f3bdc41c,0 0 0 58px #f2bf9e18}
    .garden-kicker{color:#b45c75}
    .garden-hero h1 span{color:#d95f83}
    .garden-hero p{color:#705965}
    .garden-section-head h2{color:#503c46}
    .garden-section-head p{color:#8a777d}
    .garden-total{color:#80596a;background:#fff0d1}
    .garden-unit{border-color:#f0e2e1;color:#55404a;box-shadow:0 5px 15px #59434b08}
    .garden-unit:hover{border-color:#edb8c6;box-shadow:0 12px 24px #a7677812}
    .garden-unit:focus-visible,.garden-btn:focus-visible,.garden-card:focus-visible,.garden-top-btn:focus-visible{outline-color:#e77998}
    .garden-unit-number{color:#a58c90}
    .garden-unit-icon{background:#fff0d0;color:#b47643}
    .garden-unit-theme{color:#8a777d}
    .garden-unit-count{color:#bc6c81}
    .garden-unit-count:before{background:#f3b859}
    .garden-footer{color:#a18d92}
    .garden-back,.garden-btn{border-color:#eedde0;color:#704c5a}
    .garden-back:hover,.garden-btn:hover{background:#fff4f3}
    .garden-current{color:#865b6a;background:#fff0d1}
    .garden-title-row h1{color:#503946}
    .garden-title-row h1 span{color:#d96887}
    .garden-title-row p{color:#89777d}
    .garden-progress{border-color:#f0e4e2;box-shadow:0 7px 18px #59434b08}
    .garden-progress-top{color:#715964}
    .garden-progress-top strong{color:#c95e7d}
    .garden-progress-track{background:#f8edf0}
    .garden-progress-fill{background:linear-gradient(90deg,#f3aec0,#ffd45f)}
    .garden-progress-bottom{color:#a18c91}
    .garden-instruction{color:#806e74}
    .garden-instruction b{background:#fff0d1;color:#aa7442}
    .garden-column{border-color:#f0e3e2}
    .garden-column-title{color:#8e777f}
    .garden-column-title span:last-child{color:#aa969a}
    .garden-card{border-color:#eee2e1;color:#59434c}
    .garden-card:hover:not(:disabled){border-color:#edb7c4;box-shadow:0 4px 10px #a7677810}
    .garden-card-num{color:#b29fa2}
    .garden-card.selected{background:#fff5d8;border-color:#edc45b;box-shadow:0 0 0 3px #f6d87635}
    .garden-card.correct{background:#ffedf1;border-color:#e9aaba;color:#834658}
    .garden-card.wrong{background:#fff0ed;border-color:#e3a198;color:#9d3832}
    .garden-feedback{color:#966276}
    .garden-finish{border-color:#f0e2e1;box-shadow:0 12px 28px #59434b0c}
    .garden-finish-icon{background:#fff0ce;color:#c88646}
    .garden-finish h2{color:#563c47}
    .garden-finish p{color:#89777d}
    .garden-stat{background:#fff4e6;color:#846d71}
    .garden-stat strong{color:#a8546e}
    .garden-primary{background:#de7893;color:#fff}
    .garden-primary:hover{background:#c95e7d;color:#fff}
    .garden-print-head{border-color:#e88ca4}
    .garden-print th{background:#fff0d4;color:#684a53}
    .garden-print-foot{color:#946977}
    @media(max-width:520px){.garden-top{align-items:flex-start;gap:8px}.garden-top-actions{gap:5px}.garden-top-btn{height:38px;padding:0 9px;font-size:11px}.garden-top-btn svg{width:14px;height:14px}.garden-grade{display:none}}
  `;
  document.head.append(style);
  document.body.innerHTML = '<main class="garden-app" id="gardenApp"></main><section class="garden-print" id="gardenPrint"></section>';
  const root = document.getElementById("gardenApp");

  function frame(content) {
    root.innerHTML = `<div class="garden-shell"><header class="garden-top"><button class="garden-brand" id="homeBrand" type="button" aria-label="보카블룸 홈으로"><span class="garden-logo" aria-hidden="true">✿</span><span><span class="garden-brand-name">보카블룸</span><span class="garden-brand-sub">VOCA BLOOM</span></span></button><div class="garden-top-actions"><button class="garden-top-btn" id="topHome" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10 9-7 9 7"/><path d="M5 9v11h14V9M9 20v-7h6v7"/></svg>홈 화면</button><button class="garden-top-btn" id="topPrint" type="button" ${activeLesson ? "" : "disabled title=\"단원을 선택하면 단어장을 인쇄할 수 있어요.\""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v7H6zM18 12h.01"/></svg>인쇄하기</button><span class="garden-grade">GRADE 1 · ENGLISH</span></div></header><div class="garden-notice" id="gardenNotice" role="status" aria-live="polite"></div>${content}<footer class="garden-footer">단어 하나씩, 산뜻하게 피어나는 영어 어휘.</footer></div>`;
    document.getElementById("homeBrand").addEventListener("click", showHome);
    document.getElementById("topHome").addEventListener("click", showHome);
    document.getElementById("topPrint").addEventListener("click", () => {
      if (!activeLesson) return;
      const total = lessons[activeLesson].length;
      if (matched.size !== total) {
        showNotice(`단어 ${total - matched.size}개가 남았어요. 활동을 모두 완료하면 단어장을 인쇄할 수 있어요.`);
        return;
      }
      preparePrint();
      window.print();
    });
  }

  let noticeTimer;
  function showNotice(message) {
    const notice = root.querySelector("#gardenNotice");
    if (!notice) return;
    window.clearTimeout(noticeTimer);
    notice.textContent = message;
    notice.classList.add("visible");
    noticeTimer = window.setTimeout(() => notice.classList.remove("visible"), 3600);
  }

  function showHome() {
    activeLesson = null;
    const total = Object.values(lessons).reduce((sum, list) => sum + list.length, 0);
    const cards = Object.keys(lessons).map((lesson, index) => `<button class="garden-unit" type="button" data-lesson="${lesson}" aria-label="${lesson}단원 ${themes[index]}, 어휘 ${lessons[lesson].length}개 학습하기"><div class="garden-unit-number"><span>LESSON ${String(lesson).padStart(2,"0")}</span><span class="garden-unit-icon" aria-hidden="true">${icons[index]}</span></div><h3>${lesson}단원</h3><p class="garden-unit-theme">${themes[index]}</p><span class="garden-unit-count">어휘 ${lessons[lesson].length}개</span></button>`).join("");
    frame(`<section class="garden-hero"><div class="garden-kicker">A LITTLE BLOOM OF VOCABULARY</div><h1>오늘의 단어가<br><span>활짝 피어요</span></h1><p>영어 단어와 뜻을 하나씩 연결하며 단어 실력을 키워봐요.<br>어느 단원부터 시작할까요?</p></section><section class="garden-section-head"><div><h2>배울 단원을 골라보세요</h2><p>원하는 단원을 누르면 단어 학습이 시작돼요.</p></div><span class="garden-total">총 8개 단원 · ${total}개 어휘</span></section><section class="garden-unit-grid" aria-label="학습 단원 선택">${cards}</section>`);
    root.querySelectorAll("[data-lesson]").forEach(button => button.addEventListener("click", () => startLesson(Number(button.dataset.lesson))));
  }

  function startLesson(lesson) {
    activeLesson = lesson;
    activeBatch = 0;
    matched = new Set();
    roundWords = shuffle(lessons[activeLesson]);
    showBatch();
  }

  function shuffle(items) {
    const shuffled = [...items];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  function getBatches() {
    const words = roundWords;
    return Array.from({length: Math.ceil(words.length / 8)}, (_, i) => words.slice(i * 8, (i + 1) * 8).map((pair, localIndex) => ({id:i * 8 + localIndex, en:pair[0], ko:pair[1]})));
  }

  function showBatch() {
    const batches = getBatches();
    const batch = batches[activeBatch];
    selectedEnglish = null;
    selectedMeaning = null;
    locked = false;
    const enOrder = shuffle(batch);
    const koOrder = shuffle(batch);
    const total = lessons[activeLesson].length;
    const count = matched.size;
    const content = `<div class="garden-game-head"><button class="garden-back" id="backHome" type="button"><span aria-hidden="true">←</span> 단원 선택</button><span class="garden-current">LESSON ${String(activeLesson).padStart(2,"0")}</span></div><section class="garden-title-row"><div><h1>${activeLesson}단원 <span>단어 매칭</span></h1><p>영어 단어와 알맞은 뜻을 골라 연결해 보세요.<br>이 단원의 모든 단어를 차근차근 학습해요.</p></div><button class="garden-btn garden-reset" id="restartLesson" type="button">처음부터 다시</button></section><section class="garden-progress" aria-label="학습 진행 상황"><div class="garden-progress-top"><span>전체 학습 진행</span><span><strong>${count}</strong> / ${total}개</span></div><div class="garden-progress-track" role="progressbar" aria-label="학습 진행률" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${count}"><div class="garden-progress-fill" style="width:${count / total * 100}%"></div></div><div class="garden-progress-bottom"><span>ROUND ${String(activeBatch + 1).padStart(2,"0")} / ${String(batches.length).padStart(2,"0")}</span><span>이번 묶음 ${matched.size - activeBatch * 8} / ${batch.length}</span></div></section><p class="garden-instruction"><b>1</b><span>왼쪽에서 영어 단어를, 오른쪽에서 알맞은 뜻을 하나씩 골라주세요.</span></p><section class="garden-board" id="gardenBoard"><div class="garden-column"><div class="garden-column-title"><span>ENGLISH</span><span>단어</span></div><div class="garden-card-list" id="englishList">${enOrder.map((word,index)=>cardHTML(word,"en",index)).join("")}</div></div><div class="garden-column"><div class="garden-column-title"><span>KOREAN</span><span>뜻</span></div><div class="garden-card-list" id="meaningList">${koOrder.map((word,index)=>cardHTML(word,"ko",index)).join("")}</div></div></section><div class="garden-feedback" id="gardenFeedback" role="status">천천히 살펴보고 정답을 찾아보세요.</div>`;
    frame(content);
    root.querySelector("#backHome").addEventListener("click", showHome);
    root.querySelector("#restartLesson").addEventListener("click", () => startLesson(activeLesson));
    root.querySelectorAll(".garden-card").forEach(button => button.addEventListener("click", () => chooseCard(button)));
  }

  function cardHTML(word, side, index) {
    const value = side === "en" ? word.en : word.ko;
    return `<button class="garden-card ${side === "ko" ? "meaning" : ""}" type="button" data-id="${word.id}" data-side="${side}" aria-label="${side === "en" ? "영어 단어" : "뜻"}: ${escapeHTML(value)}"><span class="garden-card-word">${escapeHTML(value)}</span><span class="garden-card-num">${String(index + 1).padStart(2,"0")}</span></button>`;
  }

  function chooseCard(button) {
    if (locked || button.disabled) return;
    if (button.dataset.side === "en") {
      if (selectedEnglish) selectedEnglish.classList.remove("selected");
      selectedEnglish = button;
    } else {
      if (selectedMeaning) selectedMeaning.classList.remove("selected");
      selectedMeaning = button;
    }
    button.classList.add("selected");
    if (selectedEnglish && selectedMeaning) checkMatch();
  }

  function checkMatch() {
    locked = true;
    const en = selectedEnglish;
    const ko = selectedMeaning;
    const feedback = root.querySelector("#gardenFeedback");
    if (en.dataset.id === ko.dataset.id) {
      matched.add(Number(en.dataset.id));
      [en,ko].forEach(card => {card.classList.remove("selected");card.classList.add("correct");card.disabled = true;card.querySelector(".garden-card-num").textContent = "✓";});
      selectedEnglish = null;
      selectedMeaning = null;
      locked = false;
      const total = lessons[activeLesson].length;
      const batch = getBatches()[activeBatch];
      feedback.textContent = "정답이에요! 잘 찾았어요.";
      if (matched.size === total || matched.size === (activeBatch + 1) * 8) window.setTimeout(showRoundComplete, 280);
      else refreshProgress();
    } else {
      en.classList.remove("selected");ko.classList.remove("selected");en.classList.add("wrong");ko.classList.add("wrong");
      feedback.textContent = "다시 살펴보고 알맞은 뜻을 찾아보세요.";feedback.classList.add("error");
      selectedEnglish = null;selectedMeaning = null;
      window.setTimeout(() => {en.classList.remove("wrong");ko.classList.remove("wrong");locked = false;}, 480);
    }
  }

  function refreshProgress() {
    const total = lessons[activeLesson].length;
    const top = root.querySelector(".garden-progress-top");
    const fill = root.querySelector(".garden-progress-fill");
    const bar = root.querySelector("[role=progressbar]");
    top.innerHTML = `<span>전체 학습 진행</span><span><strong>${matched.size}</strong> / ${total}개</span>`;
    fill.style.width = `${matched.size / total * 100}%`;
    bar.setAttribute("aria-valuenow", matched.size);
    root.querySelector(".garden-progress-bottom span:last-child").textContent = `이번 묶음 ${matched.size - activeBatch * 8} / ${getBatches()[activeBatch].length}`;
  }

  function showRoundComplete() {
    const total = lessons[activeLesson].length;
    if (matched.size === total) { showFinal(); return; }
    const batch = getBatches()[activeBatch];
    const content = `<section class="garden-finish"><div class="garden-finish-icon" aria-hidden="true">✓</div><h2>${activeBatch + 1}번째 묶음 완료!</h2><p>지금까지 ${matched.size}개를 맞혔어요. 차근차근 잘하고 있어요!</p><div class="garden-stats"><div class="garden-stat"><strong>${matched.size} / ${total}</strong>전체 단어</div><div class="garden-stat"><strong>${activeBatch + 1} / ${getBatches().length}</strong>완료한 묶음</div></div><button class="garden-btn garden-primary" id="nextBatch" type="button">다음 단어로 <span aria-hidden="true">→</span></button></section>`;
    frame(`<div class="garden-game-head"><button class="garden-back" id="backHome" type="button">← 단원 선택</button><span class="garden-current">LESSON ${String(activeLesson).padStart(2,"0")}</span></div>${content}`);
    root.querySelector("#backHome").addEventListener("click", showHome);
    root.querySelector("#nextBatch").addEventListener("click", () => {activeBatch++;showBatch();});
  }

  function showFinal() {
    const total = lessons[activeLesson].length;
    frame(`<div class="garden-game-head"><button class="garden-back" id="backHome" type="button">← 단원 선택</button><span class="garden-current">LESSON ${String(activeLesson).padStart(2,"0")}</span></div><section class="garden-finish"><div class="garden-finish-icon" aria-hidden="true">✿</div><h2>${activeLesson}단원 어휘를 모두 익혔어요!</h2><p>${total}개 단어를 모두 짝지었어요. 정말 잘했어요! 단어장을 저장해 복습해 보세요.</p><div class="garden-stats"><div class="garden-stat"><strong>${total} / ${total}</strong>매칭 완료</div><div class="garden-stat"><strong>${getBatches().length} / ${getBatches().length}</strong>모든 묶음</div></div><div class="garden-finish-actions"><button class="garden-btn garden-primary" id="saveVocab" type="button">단어장 PDF 저장</button><button class="garden-btn" id="againLesson" type="button">한 번 더 연습</button></div></section>`);
    root.querySelector("#backHome").addEventListener("click", showHome);
    root.querySelector("#saveVocab").addEventListener("click", () => window.print());
    root.querySelector("#againLesson").addEventListener("click", () => startLesson(activeLesson));
    preparePrint();
  }

  function preparePrint() {
    const words = lessons[activeLesson];
    document.getElementById("gardenPrint").innerHTML = `<div class="garden-print-head"><div><h1>Lesson ${activeLesson} · 어휘 단어장</h1><p>단어정원에서 학습한 어휘를 복습해 보세요.</p></div><div class="garden-print-name">이름: ____________________</div></div><table><thead><tr><th>No.</th><th>Vocabulary</th><th>뜻</th></tr></thead><tbody>${words.map(([en,ko],index) => `<tr><td>${index + 1}</td><td>${escapeHTML(en)}</td><td>${escapeHTML(ko)}</td></tr>`).join("")}</tbody></table><div class="garden-print-foot">WORD GARDEN · MIDDLE SCHOOL LESSON ${String(activeLesson).padStart(2,"0")}</div>`;
  }

  showHome();
})();
