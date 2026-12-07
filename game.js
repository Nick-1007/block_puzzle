(() => {
  const GRID_SIZE = 8;
  const STORAGE_KEY_BEST = "neon_grid_8x8_best_v1";
  const STORAGE_KEY_SOUND = "neon_grid_8x8_sound_v1";
  const STORAGE_KEY_UNLOCKED = "neon_grid_8x8_unlocked_stages_v1";
  const STORAGE_KEY_SELECTED_STAGE = "neon_grid_8x8_selected_stage_v1";
  const STORAGE_KEY_LANG = "neon_grid_8x8_lang_v1";

  const I18N = {
    ko: {
      pageTitle: "NEON POP: LUNA - 8x8 블록 퍼즐",
      nextUnlock: (n) => `다음 해금 ${n.toLocaleString()}점`,
      allUnlocked: "모든 스테이지 해금 완료 ★",
      stageUnlockedToast: (name) => `✨ ${name} 해금!`,
      lineClearCombo: (lines, comboN, pts) => `${lines}줄 클리어! COMBO x${comboN} (+${pts})`,
      feverStartToast: "🔥 FEVER x2! (3턴간 점수 2배)",
      feverBadge: (turns) => `🔥 FEVER x2 (${turns})`,
      missionPrefix: "🎯 미션:",
      missionDoneAll: "🏆 모든 미션 완료! 자유 플레이",
      missionRewardToast: (pts) => `🎯 미션 달성! +${pts}점`,
      rerollBtn: (left) => `🔄 교체 (${left})`,
      rerollToast: "🔄 블록 교체 완료!",
      revivedToast: "이어하기 완료!",
      guideLink: "게임 방법",
      privacyLink: "개인정보처리방침",
      gameoverSub: "더 이상 놓을 수 있는 블록이 없습니다.",
      finalScoreLabel: "이번 점수",
      finalBestLabel: "최고 기록",
      reviveLabel: "▶ 보드 일부 비우고 이어하기",
      reviveSub: "(리워드 광고)",
      shareBtn: "📤 내 기록 공유하기",
      playAgainBtn: "다시 시작하기",
      rewardTitle: "리워드 광고 테스트",
      rewardSub: "실제 포털 서비스에서는 광고가 표시됩니다.",
      adBlockingText: "광고를 불러오는 중입니다...",
      stageModalTitle: "루나(LUNA) 네온 스테이지",
      stageModalSub: "점수를 달성할 때마다 오리지널 가상 아이돌 배경이 해금됩니다.",
      lockScore: (n) => `${n.toLocaleString()}점 해금`,
      lockedBtn: "잠금",
      activeBtn: "적용 중 ✓",
      applyBtn: "적용하기",
      viewBtn: "감상",
      previewUsingBtn: "현재 적용 중인 배경 ✓",
      previewUseBtn: "이 배경 적용하기",
      shareTitle: "NEON POP: LUNA - 8x8 블록 퍼즐",
      shareText: (s, b, stageName, url) =>
        [
          "🎮 NEON POP: LUNA 기록 도전!",
          `이번 점수: ${s.toLocaleString()}점 (최고 ${b.toLocaleString()}점)`,
          `현재 무대: ${stageName}`,
          `바로 플레이 👉 ${url}`,
        ].join("\n"),
      shareDone: "공유가 완료되었습니다!",
      shareCopied: "기록이 복사되었습니다! 카톡이나 SNS에 붙여넣기 하세요.",
      shareFailed: "복사에 실패했습니다. 링크를 직접 공유해 주세요.",
      infoTitle: "게임 안내 & 개인정보처리방침",
      infoHtml: `
        <h3>게임 방법</h3>
        <ul>
          <li>아래 3개의 블록 중 하나를 드래그해 8x8 보드 위에 올려놓으세요.</li>
          <li><strong>피버 x2</strong>: 한 번에 2줄 이상 지우거나 3콤보를 달성하면 3턴 동안 줄 클리어 점수가 2배가 됩니다!</li>
          <li><strong>블록 교체</strong>: 한 판에 1회(이어하기 시 +1회) 남은 블록을 새로 뽑을 수 있습니다.</li>
          <li>150점 · 500점 · 1,200점을 달성하면 가상 K-pop 아이돌 <strong>루나(LUNA)</strong> 스테이지 배경이 해금됩니다.</li>
        </ul>
        <h3 id="privacy-section">개인정보처리방침 (Privacy Policy)</h3>
        <p>본 웹사이트(NEON POP: LUNA)는 별도의 회원가입이나 서버 저장 없이 브라우저 내부(localStorage)에만 최고 점수, 스테이지 해금 내역 및 사운드 설정을 저장합니다.</p>
        <p>방문자 통계 및 광고 제공을 위해 제3자 분석/광고 SDK가 사용될 수 있으며, 사용자는 브라우저 설정을 통해 쿠키를 관리할 수 있습니다.</p>
      `,
    },
    en: {
      pageTitle: "NEON POP: LUNA - 8x8 Block Puzzle",
      nextUnlock: (n) => `Next unlock: ${n.toLocaleString()}`,
      allUnlocked: "All Stages Unlocked ★",
      stageUnlockedToast: (name) => `✨ ${name} Unlocked!`,
      lineClearCombo: (lines, comboN, pts) => `${lines} Lines! COMBO x${comboN} (+${pts})`,
      feverStartToast: "🔥 FEVER x2! (3 Turns Double Score)",
      feverBadge: (turns) => `🔥 FEVER x2 (${turns})`,
      missionPrefix: "🎯 Mission:",
      missionDoneAll: "🏆 All Missions Cleared!",
      missionRewardToast: (pts) => `🎯 Mission Clear! +${pts}`,
      rerollBtn: (left) => `🔄 Swap (${left})`,
      rerollToast: "🔄 Blocks Swapped!",
      revivedToast: "Center Cleared!",
      guideLink: "How to Play",
      privacyLink: "Privacy Policy",
      gameoverSub: "No valid moves remaining.",
      finalScoreLabel: "Score",
      finalBestLabel: "Best",
      reviveLabel: "▶ Clear Center & Continue",
      reviveSub: "(Rewarded Ad)",
      shareBtn: "📤 Share Score",
      playAgainBtn: "Play Again",
      rewardTitle: "Rewarded Ad Preview",
      rewardSub: "In portal builds, a rewarded video ad will play here.",
      adBlockingText: "Loading ad...",
      stageModalTitle: "LUNA Neon Stages",
      stageModalSub: "Reach target scores to unlock original virtual idol backdrops.",
      lockScore: (n) => `Unlock at ${n.toLocaleString()}`,
      lockedBtn: "Locked",
      activeBtn: "Active ✓",
      applyBtn: "Apply",
      viewBtn: "View",
      previewUsingBtn: "Currently Active ✓",
      previewUseBtn: "Use This Backdrop",
      shareTitle: "NEON POP: LUNA - 8x8 Block Puzzle",
      shareText: (s, b, stageName, url) =>
        [
          "🎮 NEON POP: LUNA Challenge!",
          `Score: ${s.toLocaleString()} (Best: ${b.toLocaleString()})`,
          `Stage: ${stageName}`,
          `Play now 👉 ${url}`,
        ].join("\n"),
      shareDone: "Shared!",
      shareCopied: "Score copied to clipboard!",
      shareFailed: "Copy failed. Please share the link manually.",
      infoTitle: "How to Play & Privacy Policy",
      infoHtml: `
        <h3>How to Play</h3>
        <ul>
          <li>Drag any of the 3 blocks onto the 8x8 neon grid to fill rows or columns.</li>
          <li><strong>FEVER x2</strong>: Clear 2+ lines at once or hit a 3x Combo to trigger 3 turns of double line-clear points!</li>
          <li><strong>Swap Blocks</strong>: Refresh remaining tray pieces once per run (+1 on Continue).</li>
          <li>Reach 150, 500, and 1,200 points to unlock virtual K-pop idol <strong>LUNA</strong> stage backdrops.</li>
        </ul>
        <h3 id="privacy-section">Privacy Policy</h3>
        <p>NEON POP: LUNA stores your high score, unlocked stages, language, and sound preference locally in your browser (localStorage) without requiring registration.</p>
        <p>When hosted on web game portals or paired with analytics/ad services, third-party SDKs may process anonymous usage or ad delivery data under their respective privacy policies.</p>
      `,
    },
  };

  const MISSIONS = [
    {
      id: "double_clear",
      reward: 50,
      label: { ko: "한 번에 2줄 지우기 (+50)", en: "Clear 2+ lines at once (+50)" },
      check: (ctx) => ctx.totalLines >= 2,
    },
    {
      id: "combo_3",
      reward: 80,
      label: { ko: "콤보 x3 달성하기 (+80)", en: "Reach Combo x3 (+80)" },
      check: (ctx) => ctx.combo >= 3,
    },
    {
      id: "score_300",
      reward: 100,
      label: { ko: "300점 돌파하기 (+100)", en: "Reach 300 points (+100)" },
      check: (ctx) => ctx.score >= 300,
    },
    {
      id: "score_800",
      reward: 150,
      label: { ko: "800점 돌파하기 (+150)", en: "Reach 800 points (+150)" },
      check: (ctx) => ctx.score >= 800,
    },
  ];

  const STAGES = [
    {
      id: "classic",
      stageNum: 0,
      name: { ko: "STAGE 0 · 기본 그리드", en: "STAGE 0 · Classic Grid" },
      shortName: { ko: "기본 네온 그리드", en: "Classic Neon Grid" },
      desc: {
        ko: "퍼즐 집중에 최적화된 오리지널 다크 배경",
        en: "Clean dark neon grid built for pure focus",
      },
      unlockScore: 0,
      image: null,
    },
    {
      id: "studio",
      stageNum: 1,
      name: { ko: "STAGE 1 · 루나 연습실", en: "STAGE 1 · LUNA Studio" },
      shortName: { ko: "루나(LUNA) 연습실", en: "LUNA Practice Studio" },
      desc: {
        ko: "심야 네온 연습실의 가상 아이돌 루나",
        en: "Virtual idol LUNA in a midnight neon dance studio",
      },
      unlockScore: 150,
      image: "assets/stage-1-studio.jpg",
    },
    {
      id: "showcase",
      stageNum: 2,
      name: { ko: "STAGE 2 · 네온 쇼케이스", en: "STAGE 2 · Neon Showcase" },
      shortName: { ko: "네온 쇼케이스 무대", en: "Neon Showcase Stage" },
      desc: {
        ko: "사이버펑크 레이저와 홀로그램 쇼케이스",
        en: "Cyberpunk lasers and holographic showcase stage",
      },
      unlockScore: 500,
      image: "assets/stage-2-showcase.jpg",
    },
    {
      id: "dome",
      stageNum: 3,
      name: { ko: "STAGE 3 · 돔 콘서트 피날레", en: "STAGE 3 · Dome Finale" },
      shortName: { ko: "돔 콘서트 피날레", en: "Dome Concert Finale" },
      desc: {
        ko: "응원봉 물결 속 슈퍼스타 돔 피날레",
        en: "Superstar dome finale surrounded by glowing lightsticks",
      },
      unlockScore: 1200,
      image: "assets/stage-3-dome.jpg",
    },
  ];

  const PALETTE = [
    { bg: "linear-gradient(145deg, #38bdf8, #0284c7)", particle: "#38bdf8" },
    { bg: "linear-gradient(145deg, #a855f7, #7e22ce)", particle: "#c084fc" },
    { bg: "linear-gradient(145deg, #34d399, #059669)", particle: "#34d399" },
    { bg: "linear-gradient(145deg, #fbbf24, #d97706)", particle: "#fbbf24" },
    { bg: "linear-gradient(145deg, #fb7185, #e11d48)", particle: "#fb7185" },
    { bg: "linear-gradient(145deg, #818cf8, #4f46e5)", particle: "#818cf8" },
  ];

  // 블록 도형 정의 (weight는 출현 빈도)
  const SHAPES = [
    { weight: 5, matrix: [[1]] },
    { weight: 7, matrix: [[1, 1]] },
    { weight: 7, matrix: [[1], [1]] },
    { weight: 7, matrix: [[1, 1, 1]] },
    { weight: 7, matrix: [[1], [1], [1]] },
    { weight: 5, matrix: [[1, 1, 1, 1]] },
    { weight: 5, matrix: [[1], [1], [1], [1]] },
    { weight: 3, matrix: [[1, 1, 1, 1, 1]] },
    { weight: 3, matrix: [[1], [1], [1], [1], [1]] },
    { weight: 8, matrix: [[1, 1], [1, 1]] },
    { weight: 3, matrix: [[1, 1, 1], [1, 1, 1], [1, 1, 1]], heavy: true },
    { weight: 6, matrix: [[1, 0], [1, 1]] },
    { weight: 6, matrix: [[0, 1], [1, 1]] },
    { weight: 6, matrix: [[1, 1], [1, 0]] },
    { weight: 6, matrix: [[1, 1], [0, 1]] },
    { weight: 5, matrix: [[1, 0, 0], [1, 0, 0], [1, 1, 1]], heavy: true },
    { weight: 5, matrix: [[0, 0, 1], [0, 0, 1], [1, 1, 1]], heavy: true },
    { weight: 5, matrix: [[1, 1, 1], [1, 0, 0], [1, 0, 0]], heavy: true },
    { weight: 5, matrix: [[1, 1, 1], [0, 0, 1], [0, 0, 1]], heavy: true },
    { weight: 5, matrix: [[1, 1, 1], [0, 1, 0]] },
    { weight: 5, matrix: [[0, 1, 0], [1, 1, 1]] },
    { weight: 5, matrix: [[1, 0], [1, 1], [1, 0]] },
    { weight: 5, matrix: [[0, 1], [1, 1], [0, 1]] },
    { weight: 4, matrix: [[1, 1, 0], [0, 1, 1]] },
    { weight: 4, matrix: [[0, 1, 1], [1, 1, 0]] },
    { weight: 4, matrix: [[1, 0], [1, 1], [0, 1]] },
    { weight: 4, matrix: [[0, 1], [1, 1], [1, 0]] },
  ];

  // DOM 요소
  const boardEl = document.getElementById("board");
  const boardWrapperEl = document.getElementById("board-wrapper");
  const fxCanvas = document.getElementById("fx-canvas");
  const fxCtx = fxCanvas.getContext("2d");
  const floatingTextLayer = document.getElementById("floating-text-layer");
  const traySlots = Array.from(document.querySelectorAll(".tray-slot"));
  const dragLayer = document.getElementById("drag-layer");

  const scoreEl = document.getElementById("score-value");
  const bestEl = document.getElementById("best-value");
  const comboPillEl = document.getElementById("combo-pill");
  const stageHeaderBtn = document.getElementById("stage-header-btn");
  const stageStripBtn = document.getElementById("stage-strip");
  const stageCurrentNameEl = document.getElementById("stage-current-name");
  const stageNextLabelEl = document.getElementById("stage-next-label");
  const stageProgressFillEl = document.getElementById("stage-progress-fill");
  const stageBgImageEl = document.getElementById("stage-bg-image");
  const missionPillEl = document.getElementById("mission-pill");
  const rerollBtn = document.getElementById("reroll-btn");
  const langBtn = document.getElementById("lang-btn");
  const soundBtn = document.getElementById("sound-btn");
  const restartBtn = document.getElementById("restart-btn");
  const infoBtn = document.getElementById("info-btn");

  const stageModal = document.getElementById("stage-modal");
  const closeStageBtn = document.getElementById("close-stage-btn");
  const stageGridEl = document.getElementById("stage-grid");

  const artPreviewModal = document.getElementById("art-preview-modal");
  const closeArtPreviewBtn = document.getElementById("close-art-preview-btn");
  const artPreviewTitleEl = document.getElementById("art-preview-title");
  const artPreviewImgEl = document.getElementById("art-preview-img");
  const usePreviewStageBtn = document.getElementById("use-preview-stage-btn");

  const gameoverModal = document.getElementById("gameover-modal");
  const finalScoreEl = document.getElementById("final-score");
  const finalBestEl = document.getElementById("final-best");
  const reviveBtn = document.getElementById("revive-btn");
  const shareScoreBtn = document.getElementById("share-score-btn");
  const shareFeedbackEl = document.getElementById("share-feedback");
  const playAgainBtn = document.getElementById("play-again-btn");

  const infoModal = document.getElementById("info-modal");
  const closeInfoBtn = document.getElementById("close-info-btn");
  const openGuideLink = document.getElementById("open-guide-link");
  const openPrivacyLink = document.getElementById("open-privacy-link");

  // 상태
  let lang = loadLanguage();
  let board = createEmptyBoard();
  let tray = [null, null, null];
  let score = 0;
  let bestScore = loadBestScore();
  let unlockedStages = loadUnlockedStages(bestScore);
  let selectedStageId = loadSelectedStage(unlockedStages);
  let previewStageId = null;
  let combo = 0;
  let feverTurns = 0;
  let missionIdx = 0;
  let rerollsLeft = 1;
  let reviveUsed = false;
  let isAnimating = false;
  let soundEnabled = loadSoundPreference();
  let adMuted = false;
  let portalMuted = false;
  let audioCtx = null;

  // 드래그 상태
  let activeDrag = null;

  // 파티클 상태
  let particles = [];
  let particleRaf = null;

  function createEmptyBoard() {
    return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(-1));
  }

  function loadBestScore() {
    try {
      return Number(localStorage.getItem(STORAGE_KEY_BEST)) || 0;
    } catch {
      return 0;
    }
  }

  function saveBestScore(value) {
    try {
      localStorage.setItem(STORAGE_KEY_BEST, String(value));
    } catch {
      // ignore storage quota/private mode errors
    }
  }

  function loadSoundPreference() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SOUND);
      return saved === null ? true : saved === "1";
    } catch {
      return true;
    }
  }

  function saveSoundPreference(enabled) {
    try {
      localStorage.setItem(STORAGE_KEY_SOUND, enabled ? "1" : "0");
    } catch {
      // ignore
    }
  }

  function loadUnlockedStages(initialBest) {
    const unlocked = new Set(["classic"]);
    try {
      const raw = localStorage.getItem(STORAGE_KEY_UNLOCKED);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach((id) => unlocked.add(id));
        }
      }
    } catch {
      // ignore
    }
    STAGES.forEach((stage) => {
      if (initialBest >= stage.unlockScore) {
        unlocked.add(stage.id);
      }
    });
    return unlocked;
  }

  function saveUnlockedStages() {
    try {
      localStorage.setItem(STORAGE_KEY_UNLOCKED, JSON.stringify(Array.from(unlockedStages)));
    } catch {
      // ignore
    }
  }

  function loadSelectedStage(unlocked) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SELECTED_STAGE);
      if (saved && unlocked.has(saved) && STAGES.some((s) => s.id === saved)) {
        return saved;
      }
    } catch {
      // ignore
    }
    return "classic";
  }

  function saveSelectedStage(stageId) {
    try {
      localStorage.setItem(STORAGE_KEY_SELECTED_STAGE, stageId);
    } catch {
      // ignore
    }
  }

  function getStageById(stageId) {
    return STAGES.find((s) => s.id === stageId) || STAGES[0];
  }

  function applySelectedStage() {
    const stage = getStageById(selectedStageId);
    if (stage.image) {
      stageBgImageEl.style.backgroundImage = `url("${stage.image}")`;
      stageBgImageEl.classList.add("visible");
      document.body.classList.add("has-stage-bg");
    } else {
      stageBgImageEl.classList.remove("visible");
      stageBgImageEl.style.backgroundImage = "";
      document.body.classList.remove("has-stage-bg");
    }
    updateStageStripUI();
  }

  function selectStage(stageId) {
    if (!unlockedStages.has(stageId)) return;
    selectedStageId = stageId;
    saveSelectedStage(stageId);
    applySelectedStage();
    renderStageGallery();
  }

  function loadLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      if (saved === "ko" || saved === "en") return saved;
    } catch {
      // ignore
    }
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("ko") ? "ko" : "en";
  }

  function saveLanguage(nextLang) {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, nextLang);
    } catch {
      // ignore
    }
  }

  function t() {
    return I18N[lang] || I18N.en;
  }

  function applyLanguage() {
    const dict = t();
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;
    langBtn.textContent = lang === "ko" ? "EN" : "KO";

    openGuideLink.textContent = dict.guideLink;
    openPrivacyLink.textContent = dict.privacyLink;

    document.getElementById("gameover-sub").textContent = dict.gameoverSub;
    document.getElementById("final-score-label").textContent = dict.finalScoreLabel;
    document.getElementById("final-best-label").textContent = dict.finalBestLabel;
    document.getElementById("revive-label").textContent = dict.reviveLabel;
    document.getElementById("revive-sub").textContent = dict.reviveSub;
    shareScoreBtn.textContent = dict.shareBtn;
    playAgainBtn.textContent = dict.playAgainBtn;

    document.getElementById("reward-title").textContent = dict.rewardTitle;
    document.getElementById("reward-sub").textContent = dict.rewardSub;
    document.getElementById("ad-blocking-text").textContent = dict.adBlockingText;

    document.getElementById("stage-modal-title").textContent = dict.stageModalTitle;
    document.getElementById("stage-modal-sub").textContent = dict.stageModalSub;
    document.getElementById("info-title").textContent = dict.infoTitle;
    document.getElementById("info-content").innerHTML = dict.infoHtml;

    updateMissionAndRerollUI();
    updateStageStripUI();
    if (!stageModal.classList.contains("hidden")) {
      renderStageGallery();
    }
  }

  function updateMissionAndRerollUI() {
    const dict = t();
    if (missionIdx >= MISSIONS.length) {
      missionPillEl.textContent = dict.missionDoneAll;
      missionPillEl.classList.add("done");
    } else {
      const m = MISSIONS[missionIdx];
      missionPillEl.textContent = `${dict.missionPrefix} ${m.label[lang]}`;
      missionPillEl.classList.remove("done");
    }

    rerollBtn.textContent = dict.rerollBtn(rerollsLeft);
    rerollBtn.disabled = rerollsLeft <= 0 || isAnimating || tray.every((p) => p === null);
  }

  function checkMissions(totalLines) {
    if (missionIdx >= MISSIONS.length) return;
    const m = MISSIONS[missionIdx];
    if (m.check({ totalLines, combo, score })) {
      score += m.reward;
      missionIdx += 1;
      playSound("unlock");
      showFloatingText(t().missionRewardToast(m.reward));
      window.AnalyticsManager?.track("mission_clear", {
        mission_id: m.id,
        reward: m.reward,
      });
      updateMissionAndRerollUI();
    }
  }

  function updateStageStripUI() {
    const dict = t();
    const current = getStageById(selectedStageId);
    stageCurrentNameEl.textContent = `★ ${current.name[lang]}`;

    const nextLocked = STAGES.find((s) => !unlockedStages.has(s.id));
    if (!nextLocked) {
      stageNextLabelEl.textContent = dict.allUnlocked;
      stageProgressFillEl.style.width = "100%";
      return;
    }

    const progressScore = Math.max(score, bestScore);
    const pct = Math.min(100, Math.max(0, Math.round((progressScore / nextLocked.unlockScore) * 100)));
    stageNextLabelEl.textContent = dict.nextUnlock(nextLocked.unlockScore);
    stageProgressFillEl.style.width = `${pct}%`;
  }

  function checkStageUnlocks() {
    const progressScore = Math.max(score, bestScore);
    let newlyUnlocked = null;

    for (const stage of STAGES) {
      if (!unlockedStages.has(stage.id) && progressScore >= stage.unlockScore) {
        unlockedStages.add(stage.id);
        newlyUnlocked = stage;
      }
    }

    if (newlyUnlocked) {
      saveUnlockedStages();
      selectedStageId = newlyUnlocked.id;
      saveSelectedStage(newlyUnlocked.id);
      applySelectedStage();
      playSound("unlock");
      showFloatingText(t().stageUnlockedToast(newlyUnlocked.shortName[lang]));
      window.AnalyticsManager?.track("stage_unlock", {
        stage_id: newlyUnlocked.id,
        score,
      });
    } else {
      updateStageStripUI();
    }
  }

  // Web Audio API 효과음 합성 (외부 오디오 파일 불필요)
  function ensureAudioCtx() {
    if (!soundEnabled || adMuted || portalMuted) return null;
    if (!audioCtx) {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (AudioContextCtor) {
        audioCtx = new AudioContextCtor();
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = "sine", volume = 0.08, delay = 0) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  function playSound(kind, comboLevel = 1) {
    if (!soundEnabled) return;
    if (kind === "pickup") {
      playTone(340, 0.06, "triangle", 0.05);
    } else if (kind === "place") {
      playTone(240, 0.08, "sine", 0.08);
      playTone(360, 0.07, "triangle", 0.05, 0.02);
    } else if (kind === "clear") {
      const base = 420 + Math.min(comboLevel, 6) * 45;
      playTone(base, 0.14, "triangle", 0.09, 0);
      playTone(base * 1.25, 0.16, "triangle", 0.09, 0.05);
      playTone(base * 1.5, 0.22, "sine", 0.1, 0.1);
    } else if (kind === "gameover") {
      playTone(300, 0.18, "sawtooth", 0.06, 0);
      playTone(230, 0.22, "sawtooth", 0.06, 0.14);
      playTone(170, 0.32, "sawtooth", 0.06, 0.3);
    } else if (kind === "revive") {
      playTone(440, 0.12, "sine", 0.08, 0);
      playTone(660, 0.18, "sine", 0.09, 0.08);
    } else if (kind === "unlock") {
      playTone(523.25, 0.12, "triangle", 0.09, 0);
      playTone(659.25, 0.12, "triangle", 0.09, 0.07);
      playTone(783.99, 0.14, "triangle", 0.1, 0.14);
      playTone(1046.5, 0.28, "sine", 0.11, 0.21);
    }
  }

  // 보드 DOM 생성
  function initBoardDOM() {
    boardEl.innerHTML = "";
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cell = document.createElement("div");
        cell.className = "cell";
        cell.dataset.row = String(r);
        cell.dataset.col = String(c);
        boardEl.appendChild(cell);
      }
    }
    resizeFxCanvas();
  }

  function resizeFxCanvas() {
    const rect = boardWrapperEl.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.max(1, Math.round(rect.width * dpr));
    fxCanvas.height = Math.max(1, Math.round(rect.height * dpr));
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getCellEl(r, c) {
    return boardEl.children[r * GRID_SIZE + c];
  }

  function renderBoard(preview = null) {
    const previewKeys = new Set();
    const clearRowSet = new Set(preview?.clearRows || []);
    const clearColSet = new Set(preview?.clearCols || []);

    if (preview && preview.valid) {
      const { piece, row, col } = preview;
      for (let pr = 0; pr < piece.matrix.length; pr++) {
        for (let pc = 0; pc < piece.matrix[0].length; pc++) {
          if (piece.matrix[pr][pc]) {
            previewKeys.add(`${row + pr},${col + pc}`);
          }
        }
      }
    }

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const cell = getCellEl(r, c);
        const colorIdx = board[r][c];
        const key = `${r},${c}`;
        const isGhost = previewKeys.has(key);
        const isClearPreview = clearRowSet.has(r) || clearColSet.has(c);

        cell.classList.remove("filled", "ghost-valid", "clear-preview");
        cell.style.background = "";

        if (colorIdx >= 0) {
          cell.classList.add("filled");
          cell.style.background = PALETTE[colorIdx].bg;
        } else if (isGhost) {
          cell.classList.add("ghost-valid");
          cell.style.background = PALETTE[preview.piece.colorIdx].bg;
        }

        if (isClearPreview && (colorIdx >= 0 || isGhost)) {
          cell.classList.add("clear-preview");
        }
      }
    }
  }

  // 랜덤 블록 생성 (가중치 기반, 한 번에 무거운 블록 3개 방지)
  function pickWeightedShape(allowHeavy) {
    const pool = allowHeavy ? SHAPES : SHAPES.filter((s) => !s.heavy);
    const total = pool.reduce((sum, s) => sum + s.weight, 0);
    let roll = Math.random() * total;
    for (const shape of pool) {
      roll -= shape.weight;
      if (roll <= 0) return shape;
    }
    return pool[0];
  }

  function refillTray() {
    let heavyCount = 0;
    tray = [0, 1, 2].map(() => {
      const allowHeavy = heavyCount < 1;
      const shape = pickWeightedShape(allowHeavy);
      if (shape.heavy) heavyCount += 1;
      return {
        matrix: shape.matrix,
        colorIdx: Math.floor(Math.random() * PALETTE.length),
      };
    });
  }

  function renderTray() {
    traySlots.forEach((slotEl, idx) => {
      slotEl.innerHTML = "";
      slotEl.classList.remove("empty", "disabled");
      const piece = tray[idx];

      if (!piece) {
        slotEl.classList.add("empty");
        return;
      }

      if (!canPlaceAnywhere(piece)) {
        slotEl.classList.add("disabled");
      }

      const rows = piece.matrix.length;
      const cols = piece.matrix[0].length;
      const maxDim = Math.max(rows, cols);
      const compact = window.innerHeight < 760;
      const baseThumb = maxDim >= 5 ? 14 : maxDim === 4 ? 17 : 20;
      const thumbCellSize = compact ? Math.round(baseThumb * 0.78) : baseThumb;

      const grid = document.createElement("div");
      grid.className = "piece-grid";
      grid.style.gridTemplateColumns = `repeat(${cols}, ${thumbCellSize}px)`;
      grid.style.gridTemplateRows = `repeat(${rows}, ${thumbCellSize}px)`;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = document.createElement("div");
          cell.className = "piece-cell";
          cell.style.width = `${thumbCellSize}px`;
          cell.style.height = `${thumbCellSize}px`;
          if (piece.matrix[r][c]) {
            cell.style.background = PALETTE[piece.colorIdx].bg;
          } else {
            cell.classList.add("empty");
          }
          grid.appendChild(cell);
        }
      }

      slotEl.appendChild(grid);
    });
  }

  function canPlace(piece, startRow, startCol) {
    const rows = piece.matrix.length;
    const cols = piece.matrix[0].length;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (!piece.matrix[r][c]) continue;
        const br = startRow + r;
        const bc = startCol + c;
        if (br < 0 || br >= GRID_SIZE || bc < 0 || bc >= GRID_SIZE) {
          return false;
        }
        if (board[br][bc] !== -1) {
          return false;
        }
      }
    }
    return true;
  }

  function canPlaceAnywhere(piece) {
    if (!piece) return false;
    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        if (canPlace(piece, r, c)) return true;
      }
    }
    return false;
  }

  function hasAnyValidMove() {
    return tray.some((piece) => piece && canPlaceAnywhere(piece));
  }

  function getLineClearsAfterHypotheticalPlace(piece, startRow, startCol) {
    const temp = board.map((row) => row.slice());
    for (let r = 0; r < piece.matrix.length; r++) {
      for (let c = 0; c < piece.matrix[0].length; c++) {
        if (piece.matrix[r][c]) {
          temp[startRow + r][startCol + c] = piece.colorIdx;
        }
      }
    }

    const clearRows = [];
    const clearCols = [];

    for (let r = 0; r < GRID_SIZE; r++) {
      if (temp[r].every((v) => v !== -1)) clearRows.push(r);
    }
    for (let c = 0; c < GRID_SIZE; c++) {
      let full = true;
      for (let r = 0; r < GRID_SIZE; r++) {
        if (temp[r][c] === -1) {
          full = false;
          break;
        }
      }
      if (full) clearCols.push(c);
    }

    return { clearRows, clearCols };
  }

  function getBoardMetrics() {
    const boardRect = boardEl.getBoundingClientRect();
    const firstCell = getCellEl(0, 0).getBoundingClientRect();
    const secondCell = getCellEl(0, 1).getBoundingClientRect();
    const cellSize = firstCell.width;
    const step = secondCell.left - firstCell.left;
    const gap = Math.max(0, step - cellSize);
    return { boardRect, cellSize, gap, step };
  }

  // 포인터 드래그 처리 (마우스 + 터치 통합)
  traySlots.forEach((slotEl) => {
    slotEl.addEventListener("pointerdown", (e) => {
      if (isAnimating) return;
      const slotIdx = Number(slotEl.dataset.slot);
      const piece = tray[slotIdx];
      if (!piece) return;

      e.preventDefault();
      ensureAudioCtx();
      playSound("pickup");

      const metrics = getBoardMetrics();
      const rows = piece.matrix.length;
      const cols = piece.matrix[0].length;
      const pieceWidth = cols * metrics.cellSize + (cols - 1) * metrics.gap;
      const pieceHeight = rows * metrics.cellSize + (rows - 1) * metrics.gap;
      const touchLiftY = e.pointerType === "touch" ? 72 : 0;

      const dragEl = document.createElement("div");
      dragEl.className = "drag-piece";
      dragEl.style.gridTemplateColumns = `repeat(${cols}, ${metrics.cellSize}px)`;
      dragEl.style.gridTemplateRows = `repeat(${rows}, ${metrics.cellSize}px)`;
      dragEl.style.gap = `${metrics.gap}px`;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = document.createElement("div");
          cell.className = "piece-cell";
          cell.style.width = `${metrics.cellSize}px`;
          cell.style.height = `${metrics.cellSize}px`;
          if (piece.matrix[r][c]) {
            cell.style.background = PALETTE[piece.colorIdx].bg;
          } else {
            cell.classList.add("empty");
          }
          dragEl.appendChild(cell);
        }
      }

      dragLayer.innerHTML = "";
      dragLayer.appendChild(dragEl);
      slotEl.style.opacity = "0.22";

      activeDrag = {
        pointerId: e.pointerId,
        slotIdx,
        slotEl,
        piece,
        dragEl,
        metrics,
        pieceWidth,
        pieceHeight,
        touchLiftY,
        currentPreview: null,
      };

      updateDragPosition(e.clientX, e.clientY);
    });
  });

  window.addEventListener("pointermove", (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;
    e.preventDefault();
    updateDragPosition(e.clientX, e.clientY);
  });

  window.addEventListener("pointerup", (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;
    finishDrag();
  });

  window.addEventListener("pointercancel", (e) => {
    if (!activeDrag || e.pointerId !== activeDrag.pointerId) return;
    cancelDrag();
  });

  function updateDragPosition(clientX, clientY) {
    const { dragEl, pieceWidth, pieceHeight, touchLiftY, metrics, piece } = activeDrag;
    const left = clientX - pieceWidth / 2;
    const top = clientY - touchLiftY - pieceHeight / 2;

    dragEl.style.left = `${left}px`;
    dragEl.style.top = `${top}px`;

    const col = Math.round((left - metrics.boardRect.left) / metrics.step);
    const row = Math.round((top - metrics.boardRect.top) / metrics.step);

    if (canPlace(piece, row, col)) {
      const { clearRows, clearCols } = getLineClearsAfterHypotheticalPlace(piece, row, col);
      activeDrag.currentPreview = { valid: true, piece, row, col, clearRows, clearCols };
      renderBoard(activeDrag.currentPreview);
    } else {
      activeDrag.currentPreview = null;
      renderBoard(null);
    }
  }

  function cancelDrag() {
    if (!activeDrag) return;
    activeDrag.slotEl.style.opacity = "";
    dragLayer.innerHTML = "";
    activeDrag = null;
    renderBoard(null);
  }

  function finishDrag() {
    if (!activeDrag) return;
    const { slotIdx, slotEl, piece, currentPreview } = activeDrag;
    slotEl.style.opacity = "";
    dragLayer.innerHTML = "";
    activeDrag = null;

    if (!currentPreview || !currentPreview.valid) {
      renderBoard(null);
      return;
    }

    placePiece(slotIdx, piece, currentPreview.row, currentPreview.col);
  }

  function placePiece(slotIdx, piece, startRow, startCol) {
    let cellCount = 0;
    const placedCoords = [];

    for (let r = 0; r < piece.matrix.length; r++) {
      for (let c = 0; c < piece.matrix[0].length; c++) {
        if (piece.matrix[r][c]) {
          const br = startRow + r;
          const bc = startCol + c;
          board[br][bc] = piece.colorIdx;
          placedCoords.push([br, bc]);
          cellCount += 1;
        }
      }
    }

    tray[slotIdx] = null;
    score += cellCount;

    // 완성된 가로/세로 줄 탐색
    const clearRows = [];
    const clearCols = [];

    for (let r = 0; r < GRID_SIZE; r++) {
      if (board[r].every((v) => v !== -1)) clearRows.push(r);
    }
    for (let c = 0; c < GRID_SIZE; c++) {
      let full = true;
      for (let r = 0; r < GRID_SIZE; r++) {
        if (board[r][c] === -1) {
          full = false;
          break;
        }
      }
      if (full) clearCols.push(c);
    }

    const totalLines = clearRows.length + clearCols.length;
    renderBoard(null);

    // 놓은 칸 팝 애니메이션
    placedCoords.forEach(([r, c]) => {
      const cell = getCellEl(r, c);
      cell.classList.remove("pop-in");
      void cell.offsetWidth;
      cell.classList.add("pop-in");
    });

    if (totalLines > 0) {
      combo += 1;
      const wasFever = feverTurns > 0;
      const feverMult = wasFever ? 2 : 1;
      const lineBonus = totalLines * totalLines * 10 * combo * feverMult;
      score += lineBonus;
      playSound("clear", combo);

      if (wasFever) {
        feverTurns = Math.max(0, feverTurns - 1);
      }
      if (!wasFever && (combo >= 3 || totalLines >= 2)) {
        feverTurns = 3;
        showFloatingText(t().feverStartToast);
      } else {
        const msg = combo > 1 ? t().lineClearCombo(totalLines, combo, lineBonus) : `+${lineBonus}`;
        showFloatingText(msg);
      }

      checkMissions(totalLines);

      const cellsToClear = new Map();
      clearRows.forEach((r) => {
        for (let c = 0; c < GRID_SIZE; c++) {
          cellsToClear.set(`${r},${c}`, [r, c, board[r][c]]);
        }
      });
      clearCols.forEach((c) => {
        for (let r = 0; r < GRID_SIZE; r++) {
          cellsToClear.set(`${r},${c}`, [r, c, board[r][c]]);
        }
      });

      isAnimating = true;
      cellsToClear.forEach(([r, c, colorIdx]) => {
        const cell = getCellEl(r, c);
        cell.classList.add("clearing");
        spawnCellParticles(r, c, PALETTE[Math.max(0, colorIdx)].particle);
      });

      setTimeout(() => {
        cellsToClear.forEach(([r, c]) => {
          board[r][c] = -1;
          getCellEl(r, c).classList.remove("clearing");
        });
        isAnimating = false;
        afterTurnUpdate();
      }, 220);
    } else {
      combo = 0;
      if (feverTurns > 0) {
        feverTurns = Math.max(0, feverTurns - 1);
      }
      checkMissions(0);
      playSound("place");
      afterTurnUpdate();
    }

    updateScoreUI();
  }

  function afterTurnUpdate() {
    if (tray.every((p) => p === null)) {
      refillTray();
    }
    renderBoard(null);
    renderTray();
    updateScoreUI();

    if (!hasAnyValidMove()) {
      triggerGameOver();
    }
  }

  function updateScoreUI() {
    if (score > bestScore) {
      bestScore = score;
      saveBestScore(bestScore);
    }
    scoreEl.textContent = score.toLocaleString();
    bestEl.textContent = bestScore.toLocaleString();

    comboPillEl.classList.remove("active", "fever");
    boardWrapperEl.classList.remove("fever-active");

    if (feverTurns > 0) {
      comboPillEl.textContent = t().feverBadge(feverTurns);
      comboPillEl.classList.add("fever");
      boardWrapperEl.classList.add("fever-active");
    } else if (combo > 1) {
      comboPillEl.textContent = `COMBO x${combo}`;
      comboPillEl.classList.add("active");
    } else {
      comboPillEl.textContent = "COMBO x1";
    }

    updateMissionAndRerollUI();
    checkStageUnlocks();
  }

  function showFloatingText(text) {
    const el = document.createElement("div");
    el.className = "floating-text";
    el.textContent = text;
    floatingTextLayer.appendChild(el);
    setTimeout(() => el.remove(), 880);
  }

  function spawnCellParticles(r, c, color) {
    const wrapperRect = boardWrapperEl.getBoundingClientRect();
    const cellRect = getCellEl(r, c).getBoundingClientRect();
    const cx = cellRect.left - wrapperRect.left + cellRect.width / 2;
    const cy = cellRect.top - wrapperRect.top + cellRect.height / 2;

    for (let i = 0; i < 6; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.4 + Math.random() * 3.2;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2.5 + Math.random() * 3,
        alpha: 1,
        color,
      });
    }

    if (!particleRaf) {
      particleRaf = requestAnimationFrame(tickParticles);
    }
  }

  function tickParticles() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles = particles.filter((p) => p.alpha > 0.03);

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;
      p.alpha *= 0.91;

      fxCtx.globalAlpha = p.alpha;
      fxCtx.fillStyle = p.color;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fxCtx.fill();
    }

    fxCtx.globalAlpha = 1;
    if (particles.length > 0) {
      particleRaf = requestAnimationFrame(tickParticles);
    } else {
      particleRaf = null;
    }
  }

  function triggerGameOver() {
    window.AdManager?.gameplayStop();
    playSound("gameover");
    finalScoreEl.textContent = score.toLocaleString();
    finalBestEl.textContent = bestScore.toLocaleString();
    shareFeedbackEl.textContent = "";
    reviveBtn.disabled = reviveUsed;
    reviveBtn.style.display = reviveUsed ? "none" : "flex";
    gameoverModal.classList.remove("hidden");
    window.AnalyticsManager?.track("game_over", {
      score,
      best_score: bestScore,
    });
  }

  async function shareScore() {
    const dict = t();
    const currentStage = getStageById(selectedStageId);
    const gameUrl = window.location.href.startsWith("http")
      ? window.location.href
      : "https://nick-1007.github.io/block_puzzle/";
    const shareText = dict.shareText(score, bestScore, currentStage.name[lang], gameUrl);

    window.AnalyticsManager?.track("share_score", {
      score,
      best_score: bestScore,
      stage_id: currentStage.id,
    });

    if (navigator.share) {
      try {
        await navigator.share({
          title: dict.shareTitle,
          text: shareText,
          url: gameUrl,
        });
        shareFeedbackEl.textContent = dict.shareDone;
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareText);
      } else {
        const ta = document.createElement("textarea");
        ta.value = shareText;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      shareFeedbackEl.textContent = dict.shareCopied;
    } catch {
      shareFeedbackEl.textContent = dict.shareFailed;
    }
  }

  async function handleRevive() {
    if (reviveUsed) return;
    reviveBtn.disabled = true;

    const watched = await window.AdManager.showRewardedAd();
    if (!watched) {
      reviveBtn.disabled = false;
      return;
    }

    reviveUsed = true;
    gameoverModal.classList.add("hidden");

    // 보드 중앙 4x4 영역을 비워 공간 확보
    for (let r = 2; r <= 5; r++) {
      for (let c = 2; c <= 5; c++) {
        if (board[r][c] !== -1) {
          spawnCellParticles(r, c, PALETTE[board[r][c]].particle);
          board[r][c] = -1;
        }
      }
    }

    // 만약 그래도 놓을 수 없다면 놓을 수 있는 블록이 나올 때까지 트레이 보장
    if (!hasAnyValidMove()) {
      refillTray();
      if (!hasAnyValidMove()) {
        tray[0] = { matrix: [[1, 1], [1, 1]], colorIdx: 0 };
      }
    }

    rerollsLeft += 1;
    playSound("revive");
    showFloatingText(t().revivedToast);
    window.AnalyticsManager?.track("reward_revive", { score });
    renderBoard(null);
    renderTray();
    updateMissionAndRerollUI();
    window.AdManager?.gameplayStart();
  }

  function handleReroll() {
    if (rerollsLeft <= 0 || isAnimating || tray.every((p) => p === null)) return;
    rerollsLeft -= 1;

    for (let i = 0; i < 3; i++) {
      if (tray[i] !== null) {
        const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
        tray[i] = {
          matrix: shape.matrix,
          colorIdx: Math.floor(Math.random() * PALETTE.length),
        };
      }
    }

    if (!hasAnyValidMove()) {
      const firstNonEmpty = tray.findIndex((p) => p !== null);
      if (firstNonEmpty >= 0) {
        tray[firstNonEmpty] = {
          matrix: [[1]],
          colorIdx: Math.floor(Math.random() * PALETTE.length),
        };
      }
    }

    playSound("pickup");
    showFloatingText(t().rerollToast);
    window.AnalyticsManager?.track("reroll_tray", { score });
    renderTray();
    updateMissionAndRerollUI();
  }

  async function startNewGame(withInterstitial = false) {
    if (withInterstitial) {
      await window.AdManager.showInterstitialIfReady();
    }
    cancelDrag();
    board = createEmptyBoard();
    score = 0;
    combo = 0;
    feverTurns = 0;
    missionIdx = 0;
    rerollsLeft = 1;
    reviveUsed = false;
    isAnimating = false;
    gameoverModal.classList.add("hidden");
    refillTray();
    renderBoard(null);
    renderTray();
    updateScoreUI();
    window.AdManager?.gameplayStart();
    window.AnalyticsManager?.track("game_start");
  }

  function updateSoundButton() {
    soundBtn.textContent = soundEnabled ? "🔊" : "🔇";
  }

  // UI 이벤트 바인딩
  soundBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    saveSoundPreference(soundEnabled);
    updateSoundButton();
    if (soundEnabled) playSound("pickup");
  });

  rerollBtn.addEventListener("click", handleReroll);
  restartBtn.addEventListener("click", () => startNewGame(false));
  playAgainBtn.addEventListener("click", () => startNewGame(true));
  reviveBtn.addEventListener("click", handleRevive);
  shareScoreBtn.addEventListener("click", shareScore);

  function renderStageGallery() {
    const dict = t();
    stageGridEl.innerHTML = "";
    for (const stage of STAGES) {
      const unlocked = unlockedStages.has(stage.id);
      const active = selectedStageId === stage.id;

      const card = document.createElement("div");
      card.className = "stage-card";
      if (!unlocked) card.classList.add("locked");
      if (active) card.classList.add("active");

      const thumb = document.createElement("div");
      thumb.className = "stage-thumb";
      if (stage.image) {
        const img = document.createElement("img");
        img.src = stage.image;
        img.alt = stage.shortName[lang];
        img.loading = "lazy";
        thumb.appendChild(img);
      } else {
        const classicBadge = document.createElement("div");
        classicBadge.style.fontSize = "0.85rem";
        classicBadge.style.fontWeight = "800";
        classicBadge.style.color = "#38bdf8";
        classicBadge.textContent = "NEON GRID";
        thumb.appendChild(classicBadge);
      }

      if (!unlocked) {
        const lockOverlay = document.createElement("div");
        lockOverlay.className = "stage-lock-badge";
        const icon = document.createElement("span");
        icon.textContent = "🔒";
        const label = document.createElement("div");
        label.textContent = dict.lockScore(stage.unlockScore);
        lockOverlay.appendChild(icon);
        lockOverlay.appendChild(label);
        thumb.appendChild(lockOverlay);
      }

      const body = document.createElement("div");
      body.className = "stage-card-body";

      const title = document.createElement("div");
      title.className = "stage-card-title";
      title.textContent = stage.name[lang];

      const desc = document.createElement("div");
      desc.className = "stage-card-desc";
      desc.textContent = stage.desc[lang];

      const actions = document.createElement("div");
      actions.className = "stage-card-actions";

      const equipBtn = document.createElement("button");
      equipBtn.type = "button";
      equipBtn.className = active ? "stage-mini-btn primary" : "stage-mini-btn";
      if (!unlocked) {
        equipBtn.textContent = dict.lockedBtn;
        equipBtn.disabled = true;
      } else if (active) {
        equipBtn.textContent = dict.activeBtn;
        equipBtn.disabled = true;
      } else {
        equipBtn.textContent = dict.applyBtn;
        equipBtn.addEventListener("click", () => selectStage(stage.id));
      }
      actions.appendChild(equipBtn);

      if (unlocked && stage.image) {
        const viewBtn = document.createElement("button");
        viewBtn.type = "button";
        viewBtn.className = "stage-mini-btn";
        viewBtn.textContent = dict.viewBtn;
        viewBtn.addEventListener("click", () => openArtPreview(stage));
        actions.appendChild(viewBtn);
      }

      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(actions);

      card.appendChild(thumb);
      card.appendChild(body);
      stageGridEl.appendChild(card);
    }
  }

  function openStageModal() {
    window.AdManager?.gameplayStop();
    renderStageGallery();
    stageModal.classList.remove("hidden");
  }

  function closeStageModal() {
    stageModal.classList.add("hidden");
    if (gameoverModal.classList.contains("hidden") && infoModal.classList.contains("hidden")) {
      window.AdManager?.gameplayStart();
    }
  }

  function openArtPreview(stage) {
    if (!stage || !stage.image) return;
    const dict = t();
    previewStageId = stage.id;
    artPreviewTitleEl.textContent = stage.name[lang];
    artPreviewImgEl.src = stage.image;
    usePreviewStageBtn.textContent =
      selectedStageId === stage.id ? dict.previewUsingBtn : dict.previewUseBtn;
    usePreviewStageBtn.disabled = selectedStageId === stage.id;
    artPreviewModal.classList.remove("hidden");
  }

  function openInfoModal(scrollToPrivacy = false) {
    window.AdManager?.gameplayStop();
    infoModal.classList.remove("hidden");
    if (scrollToPrivacy) {
      document.getElementById("privacy-section")?.scrollIntoView({ behavior: "smooth" });
    }
  }

  function closeInfoModal() {
    infoModal.classList.add("hidden");
    if (gameoverModal.classList.contains("hidden") && stageModal.classList.contains("hidden")) {
      window.AdManager?.gameplayStart();
    }
  }

  langBtn.addEventListener("click", () => {
    lang = lang === "ko" ? "en" : "ko";
    saveLanguage(lang);
    applyLanguage();
  });

  stageHeaderBtn.addEventListener("click", openStageModal);
  stageStripBtn.addEventListener("click", openStageModal);
  closeStageBtn.addEventListener("click", closeStageModal);
  stageModal.addEventListener("click", (e) => {
    if (e.target === stageModal) closeStageModal();
  });

  closeArtPreviewBtn.addEventListener("click", () => artPreviewModal.classList.add("hidden"));
  artPreviewModal.addEventListener("click", (e) => {
    if (e.target === artPreviewModal) artPreviewModal.classList.add("hidden");
  });
  usePreviewStageBtn.addEventListener("click", () => {
    if (previewStageId) {
      selectStage(previewStageId);
      artPreviewModal.classList.add("hidden");
    }
  });

  infoBtn.addEventListener("click", () => openInfoModal(false));
  openGuideLink.addEventListener("click", () => openInfoModal(false));
  openPrivacyLink.addEventListener("click", () => openInfoModal(true));
  closeInfoBtn.addEventListener("click", closeInfoModal);
  infoModal.addEventListener("click", (e) => {
    if (e.target === infoModal) closeInfoModal();
  });

  window.addEventListener("resize", () => {
    resizeFxCanvas();
    renderTray();
  });

  // 초기화
  async function bootstrap() {
    window.AnalyticsManager?.init();
    await window.AdManager?.init({
      onPauseAudio: () => {
        adMuted = true;
      },
      onResumeAudio: () => {
        adMuted = false;
      },
      onPortalMuteChange: (muted) => {
        portalMuted = muted;
      },
    });
    updateSoundButton();
    applyLanguage();
    applySelectedStage();
    initBoardDOM();
    await startNewGame(false);
  }

  bootstrap();
})();
