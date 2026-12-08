/* ==========================================================================
   PBO Master Quiz — Application Logic
   Loads questions from questions.json (with automatic file:// fallback)
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_HISTORY_KEY = 'pbo-quiz-history-v1';
  const STORAGE_THEME_KEY = 'pbo-quiz-color-scheme';
  const CORE_TOPICS = new Set([
    'Dasar OOP & Constructor',
    'Enkapsulasi & Access Modifier',
    'Inheritance & Super',
    'Overriding & Overloading',
    'Polymorphism & Casting',
    'Abstract, Interface & Inner Class',
    'UML Class Diagram & Coupling'
  ]);
  const TILE_COLORS = [
    'var(--tile-0)',
    'var(--tile-1)',
    'var(--tile-2)',
    'var(--tile-3)',
    'var(--tile-4)',
    'var(--tile-5)'
  ];

  // ==================== State ====================
  let allQuestions = [];
  let topicList = [];
  let soundEnabled = true;
  let audioCtx = null;

  let session = null; // Active quiz session state
  let lastConfig = null; // For "Main Lagi"
  let timerInterval = null;
  let timerRemainingMs = 0;
  let timerTotalMs = 0;
  let timerLastTick = 0;
  let timerPaused = false;
  let questionStartTime = 0;
  let currentReviewFilter = 'wrong';

  // ==================== DOM References ====================
  const $ = (id) => document.getElementById(id);

  const views = {
    home: $('view-home'),
    quiz: $('view-quiz'),
    results: $('view-results')
  };

  const els = {
    announcer: $('live-announcer'),
    brandHomeBtn: $('brand-home-btn'),
    btnCheatsheet: $('btn-cheatsheet'),
    btnSound: $('btn-sound'),
    soundIcon: $('sound-icon'),
    btnTheme: $('btn-theme'),
    btnResetHistory: $('btn-reset-history'),

    // Home
    statBestScore: $('stat-best-score'),
    statAvgAcc: $('stat-avg-acc'),
    statTotalAnswered: $('stat-total-answered'),
    statWrongBank: $('stat-wrong-bank'),
    selectCount: $('select-count'),
    selectTimer: $('select-timer'),
    optShuffleQ: $('opt-shuffle-q'),
    optShuffleOpt: $('opt-shuffle-opt'),
    btnStartQuiz: $('btn-start-quiz'),
    btnRetrySavedWrong: $('btn-retry-saved-wrong'),
    savedWrongCount: $('saved-wrong-count'),
    setupWarning: $('setup-warning'),
    topicGrid: $('topic-grid'),
    selectedPoolCount: $('selected-pool-count'),
    selectedTopicCount: $('selected-topic-count'),
    btnSelectAllTopics: $('btn-select-all-topics'),
    btnSelectCoreTopics: $('btn-select-core-topics'),
    btnClearTopics: $('btn-clear-topics'),

    // Quiz
    btnQuitQuiz: $('btn-quit-quiz'),
    hudModeBadge: $('hud-mode-badge'),
    hudCounter: $('hud-counter'),
    hudStreak: $('hud-streak'),
    hudStreakVal: $('hud-streak-val'),
    hudScoreVal: $('hud-score-val'),
    hudTimerBox: $('hud-timer-box'),
    hudTimerVal: $('hud-timer-val'),
    btnPauseTimer: $('btn-pause-timer'),
    progressBar: $('quiz-progress-bar'),
    progressFill: $('quiz-progress-fill'),
    timerTrack: $('timer-track'),
    timerFill: $('timer-fill'),
    questionCard: $('question-card'),
    qTopicBadge: $('q-topic-badge'),
    qTypeBadge: $('q-type-badge'),
    qPointsToast: $('q-points-toast'),
    qText: $('quiz-question-text'),
    qCodeWrap: $('q-code-wrap'),
    qCodeLang: $('q-code-lang'),
    qCodeContent: $('q-code-content'),
    qMultiHint: $('q-multi-hint'),
    optionsContainer: $('options-container'),
    multiSubmitWrap: $('multi-submit-wrap'),
    btnSubmitMulti: $('btn-submit-multi'),
    multiSelectedCount: $('multi-selected-count'),
    feedbackPanel: $('feedback-panel'),
    feedbackIcon: $('feedback-icon'),
    feedbackTitle: $('feedback-title'),
    feedbackSubtitle: $('feedback-subtitle'),
    feedbackExplanation: $('feedback-explanation'),
    btnNextQuestion: $('btn-next-question'),

    // Results
    resGradeRing: $('res-grade-ring'),
    resGrade: $('res-grade'),
    resAccuracyText: $('res-accuracy-text'),
    resModeLabel: $('res-mode-label'),
    resultsTitle: $('results-title'),
    resMessage: $('res-message'),
    btnRetryWrongNow: $('btn-retry-wrong-now'),
    resWrongBtnCount: $('res-wrong-btn-count'),
    btnPlayAgain: $('btn-play-again'),
    btnBackHome: $('btn-back-home'),
    resScore: $('res-score'),
    resCorrect: $('res-correct'),
    resWrong: $('res-wrong'),
    resMaxStreak: $('res-max-streak'),
    resAvgTime: $('res-avg-time'),
    topicBreakdownList: $('topic-breakdown-list'),
    tabCountWrong: $('tab-count-wrong'),
    tabCountAll: $('tab-count-all'),
    tabCountCorrect: $('tab-count-correct'),
    reviewList: $('review-list'),

    // Dialogs
    dialogCheatsheet: $('dialog-cheatsheet'),
    dialogQuit: $('dialog-quit'),
    btnConfirmQuit: $('btn-confirm-quit')
  };

  // ==================== Utilities ====================
  function announce(msg) {
    els.announcer.textContent = '';
    requestAnimationFrame(() => {
      els.announcer.textContent = msg;
    });
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  /**
   * Safe single-pass syntax highlighter for Java & UML snippet blocks
   */
  function highlightCode(raw) {
    const escaped = escapeHtml(raw);
    const tokenRegex =
      /(\/\/[^\n]*)|(&quot;[^&]*?&quot;|"[^"\n]*")|(───▷|- - ▷|- - &gt;|◆───|◇───|───)|\b(public|private|protected|class|interface|abstract|extends|implements|static|final|void|new|this|super|return|if|else|for|while|do|switch|case|default|break|continue|try|catch|finally|throw|throws|package|import|instanceof|int|double|float|long|short|byte|char|boolean|true|false|null)\b|\b(String|System|Object|Exception|IOException|FileNotFoundException|EOFException|RuntimeException|Integer|Math|Parent|Child|Employee|Manager|Mahasiswa|Tugas|Jurusan|SmartCard|Email|Outer|NonStaticInner|StaticInner|Tanggal|Citrus|Grapefruit|Tangelo|Ski|DownhillSki|Class[A-F])\b|\b(\d+(?:_\d+)*[FL]?)\b/g;

    return escaped.replace(tokenRegex, (match, com, str, uml, kw, type, num) => {
      if (com) return `<span class="tok-com">${com}</span>`;
      if (str) return `<span class="tok-str">${str}</span>`;
      if (uml) return `<span class="tok-uml">${uml}</span>`;
      if (kw) return `<span class="tok-kw">${kw}</span>`;
      if (type) return `<span class="tok-type">${type}</span>`;
      if (num) return `<span class="tok-num">${num}</span>`;
      return match;
    });
  }

  // ==================== Sound Effects (Web Audio API) ====================
  function playTone(type) {
    if (!soundEnabled) return;
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const playNote = (freq, start, duration, gainVal = 0.08, oscType = 'sine') => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = oscType;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(0.001, now + start);
        gain.gain.exponentialRampToValueAtTime(gainVal, now + start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + start);
        osc.stop(now + start + duration + 0.02);
      };

      if (type === 'correct') {
        playNote(523.25, 0, 0.12);
        playNote(659.25, 0.09, 0.18);
      } else if (type === 'streak') {
        playNote(523.25, 0, 0.1);
        playNote(659.25, 0.08, 0.1);
        playNote(783.99, 0.16, 0.22);
      } else if (type === 'wrong') {
        playNote(220, 0, 0.18, 0.07, 'triangle');
        playNote(175, 0.12, 0.22, 0.07, 'triangle');
      } else if (type === 'finish') {
        playNote(523.25, 0, 0.12);
        playNote(659.25, 0.1, 0.12);
        playNote(783.99, 0.2, 0.14);
        playNote(1046.5, 0.32, 0.32);
      }
    } catch (_) {}
  }

  // ==================== Theme Toggle (Modern Web Guidance) ====================
  function getSystemScheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyThemeMeta(val) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = val === 'light' || val === 'dark' ? val : 'light dark';
  }

  function toggleTheme() {
    let stored = null;
    try {
      stored = localStorage.getItem(STORAGE_THEME_KEY);
    } catch (_) {}
    const system = getSystemScheme();
    const currentRendered = stored === 'light' || stored === 'dark' ? stored : system;
    const target = currentRendered === 'dark' ? 'light' : 'dark';

    try {
      if (target === system) {
        localStorage.removeItem(STORAGE_THEME_KEY);
        applyThemeMeta('light dark');
      } else {
        localStorage.setItem(STORAGE_THEME_KEY, target);
        applyThemeMeta(target);
      }
    } catch (_) {
      applyThemeMeta(target);
    }
    announce(`Tema diubah ke mode ${target === 'dark' ? 'gelap' : 'terang'}.`);
  }

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_THEME_KEY) {
      applyThemeMeta(e.newValue);
    }
  });

  // ==================== History Persistence ====================
  function loadHistory() {
    const fallback = {
      bestScore: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      wrongIds: []
    };
    try {
      const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        bestScore: Number(parsed.bestScore) || 0,
        totalAnswered: Number(parsed.totalAnswered) || 0,
        totalCorrect: Number(parsed.totalCorrect) || 0,
        wrongIds: Array.isArray(parsed.wrongIds) ? parsed.wrongIds : []
      };
    } catch (_) {
      return fallback;
    }
  }

  function saveHistory(hist) {
    try {
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(hist));
    } catch (_) {}
  }

  function updateHistoryFromSession(sess) {
    const hist = loadHistory();
    if (sess.score > hist.bestScore) hist.bestScore = sess.score;
    hist.totalAnswered += sess.answers.length;
    const correctCount = sess.answers.filter((a) => a.isCorrect).length;
    hist.totalCorrect += correctCount;

    const wrongSet = new Set(hist.wrongIds);
    for (const ans of sess.answers) {
      if (ans.isCorrect) {
        wrongSet.delete(ans.question.id);
      } else {
        wrongSet.add(ans.question.id);
      }
    }
    hist.wrongIds = Array.from(wrongSet);
    saveHistory(hist);
  }

  function renderHomeHistory() {
    const hist = loadHistory();
    els.statBestScore.textContent = hist.bestScore.toLocaleString('id-ID');
    els.statTotalAnswered.textContent = hist.totalAnswered.toLocaleString('id-ID');
    els.statAvgAcc.textContent =
      hist.totalAnswered > 0
        ? `${Math.round((hist.totalCorrect / hist.totalAnswered) * 100)}%`
        : '–';

    const validWrongIds = hist.wrongIds.filter((id) =>
      allQuestions.some((q) => q.id === id)
    );
    els.statWrongBank.textContent = String(validWrongIds.length);
    els.savedWrongCount.textContent = String(validWrongIds.length);
    els.btnRetrySavedWrong.hidden = validWrongIds.length === 0;
  }

  // ==================== View Navigation ====================
  function showView(name) {
    Object.entries(views).forEach(([key, sec]) => {
      const isTarget = key === name;
      sec.hidden = !isTarget;
      sec.classList.toggle('active', isTarget);
    });

    const titles = {
      home: 'PBO Master Quiz — Persiapan UAS Teori PBO (Java & UML)',
      quiz: 'Sedang Mengerjakan Kuis — PBO Master Quiz',
      results: 'Hasil & Pembahasan — PBO Master Quiz'
    };
    document.title = titles[name] || titles.home;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // ==================== Home / Topic Rendering ====================
  function renderTopics() {
    const counts = new Map();
    for (const q of allQuestions) {
      counts.set(q.topic, (counts.get(q.topic) || 0) + 1);
    }
    topicList = Array.from(counts.entries());

    els.topicGrid.innerHTML = topicList
      .map(([topic, count], idx) => {
        const id = `topic-cb-${idx}`;
        return `
          <label class="topic-chip" for="${id}">
            <input type="checkbox" id="${id}" name="topic-filter" value="${escapeHtml(topic)}" checked>
            <span class="topic-chip-box">
              <span>${escapeHtml(topic)}</span>
              <span class="topic-count-pill">${count}</span>
            </span>
          </label>
        `;
      })
      .join('');

    els.topicGrid.querySelectorAll('input[name="topic-filter"]').forEach((cb) => {
      cb.addEventListener('change', updateSelectedTopicCounts);
    });
    updateSelectedTopicCounts();
  }

  function getSelectedTopics() {
    return Array.from(
      els.topicGrid.querySelectorAll('input[name="topic-filter"]:checked')
    ).map((cb) => cb.value);
  }

  function updateSelectedTopicCounts() {
    const selected = new Set(getSelectedTopics());
    const matching = allQuestions.filter((q) => selected.has(q.topic));
    els.selectedTopicCount.textContent = String(selected.size);
    els.selectedPoolCount.textContent = String(matching.length);
    els.setupWarning.hidden = true;
  }

  // ==================== Quiz Lifecycle ====================
  function startQuiz(config) {
    stopTimer();
    let pool = [];
    if (config.specificIds && config.specificIds.length > 0) {
      const idSet = new Set(config.specificIds);
      pool = allQuestions.filter((q) => idSet.has(q.id));
    } else {
      const topicSet = new Set(config.topics);
      pool = allQuestions.filter((q) => topicSet.has(q.topic));
    }

    if (pool.length === 0) {
      els.setupWarning.textContent = 'Pilih minimal satu topik terlebih dahulu.';
      els.setupWarning.hidden = false;
      return;
    }

    if (config.shuffleQuestions) {
      pool = shuffle(pool);
    }

    const limit = config.count === 'all' ? pool.length : Math.min(Number(config.count), pool.length);
    const chosenQuestions = pool.slice(0, limit).map((q) => ({
      ...q,
      displayOptions: config.shuffleOptions ? shuffle(q.options) : q.options.slice()
    }));

    lastConfig = { ...config };
    session = {
      mode: config.mode, // 'practice' | 'exam'
      timerSeconds: config.timerSeconds,
      questions: chosenQuestions,
      currentIndex: 0,
      score: 0,
      streak: 0,
      maxStreak: 0,
      answeredCurrent: false,
      answers: []
    };

    els.hudModeBadge.textContent =
      session.mode === 'practice' ? 'Mode Latihan' : 'Simulasi UAS';
    const isExam = session.mode === 'exam';
    els.hudStreak.hidden = isExam;
    els.hudScoreVal.closest('.score-pill').hidden = isExam;
    els.btnPauseTimer.hidden = isExam || session.timerSeconds === 0;
    els.hudTimerBox.hidden = session.timerSeconds === 0;
    els.timerTrack.hidden = session.timerSeconds === 0;

    showView('quiz');
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    stopTimer();
    const q = session.questions[session.currentIndex];
    const total = session.questions.length;
    const num = session.currentIndex + 1;
    session.answeredCurrent = false;
    questionStartTime = performance.now();

    // HUD
    els.hudCounter.textContent = `Soal ${num} / ${total}`;
    els.hudScoreVal.textContent = session.score.toLocaleString('id-ID');
    els.hudStreakVal.textContent = String(session.streak);
    els.hudStreak.classList.toggle('hot', session.streak >= 3);

    const pct = Math.round(((num - 1) / total) * 100);
    els.progressFill.style.width = `${pct}%`;
    els.progressBar.setAttribute('aria-valuenow', String(pct));

    // Card enter animation
    els.questionCard.classList.remove('entering');
    void els.questionCard.offsetWidth;
    els.questionCard.classList.add('entering');

    // Meta & Prompt
    els.qTopicBadge.textContent = q.topic;
    const isMulti = q.type === 'multiple';
    els.qTypeBadge.textContent = isMulti ? 'Pilihan Jamak (Checkbox)' : 'Pilihan Ganda';
    els.qPointsToast.hidden = true;
    els.qText.textContent = q.question;

    // Code snippet
    if (q.code_snippet) {
      els.qCodeWrap.hidden = false;
      const isUml = q.code_snippet.includes('───') || q.code_snippet.includes('- - >');
      els.qCodeLang.textContent = isUml ? 'UML Class Diagram' : 'Java';
      els.qCodeContent.innerHTML = highlightCode(q.code_snippet);
    } else {
      els.qCodeWrap.hidden = true;
      els.qCodeContent.textContent = '';
    }

    // Feedback & multi controls reset
    els.feedbackPanel.hidden = true;
    els.feedbackPanel.className = 'feedback-panel';
    els.qMultiHint.hidden = !isMulti;
    els.multiSubmitWrap.hidden = !isMulti;
    els.btnSubmitMulti.disabled = true;
    els.multiSelectedCount.textContent = '0';

    // Options layout (single column if options are long)
    const maxLen = Math.max(...q.displayOptions.map((o) => o.length));
    els.optionsContainer.classList.toggle('single-col', maxLen > 62 || q.displayOptions.length >= 6);
    els.optionsContainer.innerHTML = '';

    if (isMulti) {
      q.displayOptions.forEach((optText, idx) => {
        const tileColor = TILE_COLORS[idx % TILE_COLORS.length];
        const cbId = `opt-check-${idx}`;
        const label = document.createElement('label');
        label.className = 'option-check-label';
        label.setAttribute('for', cbId);
        label.style.setProperty('--tile-color', tileColor);
        label.dataset.optionValue = optText;

        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.id = cbId;
        cb.value = optText;
        cb.addEventListener('change', () => {
          if (session.answeredCurrent) return;
          label.classList.toggle('selected', cb.checked);
          updateMultiSelectionCount();
        });

        const textSpan = document.createElement('span');
        textSpan.className = 'option-text';
        textSpan.textContent = optText;

        label.append(cb, textSpan);
        els.optionsContainer.appendChild(label);
      });
    } else {
      const letters = 'ABCDEFGH';
      q.displayOptions.forEach((optText, idx) => {
        const tileColor = TILE_COLORS[idx % TILE_COLORS.length];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.style.setProperty('--tile-color', tileColor);
        btn.dataset.optionValue = optText;

        const keyBadge = document.createElement('span');
        keyBadge.className = 'option-key';
        keyBadge.textContent = letters[idx] || String(idx + 1);

        const textSpan = document.createElement('span');
        textSpan.className = 'option-text';
        textSpan.textContent = optText;

        btn.append(keyBadge, textSpan);
        btn.addEventListener('click', () => handleSingleAnswer(optText));
        els.optionsContainer.appendChild(btn);
      });
    }

    // Start Timer if configured
    if (session.timerSeconds > 0) {
      startTimer(session.timerSeconds);
    }
    announce(`Soal ${num} dari ${total}, topik ${q.topic}`);
  }

  function updateMultiSelectionCount() {
    const checked = els.optionsContainer.querySelectorAll('input[type="checkbox"]:checked').length;
    els.multiSelectedCount.textContent = String(checked);
    els.btnSubmitMulti.disabled = checked === 0;
  }

  // ==================== Timer ====================
  function startTimer(seconds) {
    stopTimer();
    timerTotalMs = seconds * 1000;
    timerRemainingMs = timerTotalMs;
    timerPaused = false;
    timerLastTick = performance.now();
    els.btnPauseTimer.textContent = '⏸';
    els.btnPauseTimer.setAttribute('aria-label', 'Jeda timer');
    updateTimerUI();

    timerInterval = window.setInterval(() => {
      if (timerPaused || session.answeredCurrent) return;
      const now = performance.now();
      const delta = now - timerLastTick;
      timerLastTick = now;
      timerRemainingMs = Math.max(0, timerRemainingMs - delta);
      updateTimerUI();

      if (timerRemainingMs <= 0) {
        stopTimer();
        handleTimeOut();
      }
    }, 100);
  }

  function stopTimer() {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function togglePauseTimer() {
    if (!session || session.mode !== 'practice' || session.answeredCurrent || session.timerSeconds === 0) {
      return;
    }
    timerPaused = !timerPaused;
    if (!timerPaused) {
      timerLastTick = performance.now();
      els.btnPauseTimer.textContent = '⏸';
      els.btnPauseTimer.setAttribute('aria-label', 'Jeda timer');
    } else {
      els.btnPauseTimer.textContent = '▶';
      els.btnPauseTimer.setAttribute('aria-label', 'Lanjutkan timer');
    }
  }

  function updateTimerUI() {
    const secs = Math.ceil(timerRemainingMs / 1000);
    els.hudTimerVal.textContent = `${secs}s`;
    const ratio = timerTotalMs > 0 ? timerRemainingMs / timerTotalMs : 1;
    els.timerFill.style.transform = `scaleX(${Math.max(0, ratio)})`;

    const isDanger = secs <= 8;
    const isWarn = !isDanger && ratio <= 0.4;
    els.hudTimerBox.classList.toggle('warning', isDanger);
    els.timerFill.classList.toggle('danger', isDanger);
    els.timerFill.classList.toggle('warn', isWarn);
  }

  // ==================== Answer Evaluation ====================
  function computePoints(isCorrect) {
    if (!isCorrect) return 0;
    const base = 100;
    const speedRatio =
      session.timerSeconds > 0 && timerTotalMs > 0
        ? Math.max(0, timerRemainingMs / timerTotalMs)
        : 0.5;
    const speedBonus = Math.round(speedRatio * 50);
    const streakBonus = Math.min(session.streak - 1, 5) * 15;
    return base + speedBonus + Math.max(0, streakBonus);
  }

  function handleSingleAnswer(selectedValue) {
    if (!session || session.answeredCurrent) return;
    const q = session.questions[session.currentIndex];
    const isCorrect = selectedValue === q.correct_answer;
    finalizeAnswer({ userAnswer: selectedValue, isCorrect, timedOut: false });
  }

  function handleMultiSubmit() {
    if (!session || session.answeredCurrent) return;
    const q = session.questions[session.currentIndex];
    const selected = Array.from(
      els.optionsContainer.querySelectorAll('input[type="checkbox"]:checked')
    ).map((cb) => cb.value);

    const correctSet = new Set(q.correct_answer);
    const selectedSet = new Set(selected);
    const isCorrect =
      correctSet.size === selectedSet.size &&
      [...correctSet].every((ans) => selectedSet.has(ans));

    finalizeAnswer({ userAnswer: selected, isCorrect, timedOut: false });
  }

  function handleTimeOut() {
    if (!session || session.answeredCurrent) return;
    const q = session.questions[session.currentIndex];
    finalizeAnswer({
      userAnswer: q.type === 'multiple' ? [] : null,
      isCorrect: false,
      timedOut: true
    });
  }

  function finalizeAnswer({ userAnswer, isCorrect, timedOut }) {
    session.answeredCurrent = true;
    stopTimer();
    const elapsedSec = Math.max(0.5, (performance.now() - questionStartTime) / 1000);
    const q = session.questions[session.currentIndex];

    if (isCorrect) {
      session.streak += 1;
      if (session.streak > session.maxStreak) session.maxStreak = session.streak;
    } else {
      session.streak = 0;
    }

    const earnedPoints = computePoints(isCorrect);
    session.score += earnedPoints;

    session.answers.push({
      question: q,
      userAnswer,
      isCorrect,
      timedOut,
      points: earnedPoints,
      elapsedSec
    });

    els.hudScoreVal.textContent = session.score.toLocaleString('id-ID');
    els.hudStreakVal.textContent = String(session.streak);
    els.hudStreak.classList.toggle('hot', session.streak >= 3);

    // Lock inputs
    els.btnSubmitMulti.disabled = true;
    els.multiSubmitWrap.hidden = true;

    if (session.mode === 'exam') {
      // Exam simulation mode: mark selected neutrally & advance quickly
      if (q.type === 'single') {
        els.optionsContainer.querySelectorAll('.option-btn').forEach((btn) => {
          btn.disabled = true;
          if (btn.dataset.optionValue === userAnswer) {
            btn.classList.add('selected');
          }
        });
      } else {
        els.optionsContainer.querySelectorAll('input[type="checkbox"]').forEach((cb) => {
          cb.disabled = true;
          cb.closest('.option-check-label').classList.add('locked');
        });
      }
      announce(timedOut ? 'Waktu habis, lanjut soal berikutnya.' : 'Jawaban tersimpan.');
      window.setTimeout(() => goToNextQuestion(), 280);
      return;
    }

    // Practice Mode: immediate visual & audio feedback + explanation
    if (isCorrect) {
      playTone(session.streak >= 3 ? 'streak' : 'correct');
      els.qPointsToast.textContent = `+${earnedPoints} pts`;
      els.qPointsToast.hidden = false;
    } else {
      playTone('wrong');
    }

    if (q.type === 'single') {
      els.optionsContainer.querySelectorAll('.option-btn').forEach((btn) => {
        btn.disabled = true;
        const val = btn.dataset.optionValue;
        const icon = document.createElement('span');
        icon.className = 'option-status-icon';
        icon.setAttribute('aria-hidden', 'true');

        if (val === q.correct_answer) {
          btn.classList.add('is-correct');
          icon.textContent = '✅';
          btn.appendChild(icon);
        } else if (val === userAnswer) {
          btn.classList.add('is-wrong');
          icon.textContent = '❌';
          btn.appendChild(icon);
        } else {
          btn.classList.add('is-dimmed');
        }
      });
    } else {
      const correctSet = new Set(q.correct_answer);
      const selectedSet = new Set(userAnswer || []);
      els.optionsContainer.querySelectorAll('.option-check-label').forEach((label) => {
        const cb = label.querySelector('input[type="checkbox"]');
        cb.disabled = true;
        label.classList.add('locked');
        const val = label.dataset.optionValue;
        const icon = document.createElement('span');
        icon.className = 'option-status-icon';
        icon.setAttribute('aria-hidden', 'true');

        if (correctSet.has(val) && selectedSet.has(val)) {
          label.classList.add('is-correct');
          icon.textContent = '✅';
          label.appendChild(icon);
        } else if (correctSet.has(val) && !selectedSet.has(val)) {
          label.classList.add('is-correct');
          icon.textContent = '💡';
          label.appendChild(icon);
        } else if (!correctSet.has(val) && selectedSet.has(val)) {
          label.classList.add('is-wrong');
          icon.textContent = '❌';
          label.appendChild(icon);
        } else {
          label.classList.add('is-dimmed');
        }
      });
    }

    // Show feedback panel
    els.feedbackPanel.hidden = false;
    els.feedbackPanel.classList.add(isCorrect ? 'correct' : 'wrong');
    if (isCorrect) {
      els.feedbackIcon.textContent = session.streak >= 3 ? '🔥' : '✅';
      els.feedbackTitle.textContent =
        session.streak >= 3 ? `On Fire! Streak ${session.streak}x!` : 'Jawaban Tepat!';
      els.feedbackSubtitle.textContent = `+${earnedPoints} poin • Waktu ${elapsedSec.toFixed(1)} detik`;
    } else if (timedOut) {
      els.feedbackIcon.textContent = '⏰';
      els.feedbackTitle.textContent = 'Waktu Habis!';
      els.feedbackSubtitle.textContent = 'Streak ter-reset. Pelajari pembahasannya di bawah.';
    } else {
      els.feedbackIcon.textContent = '❌';
      els.feedbackTitle.textContent = 'Kurang Tepat!';
      els.feedbackSubtitle.textContent = 'Cermati pembahasannya agar tidak terjebak lagi di UAS.';
    }

    els.feedbackExplanation.textContent = q.explanation;
    const isLast = session.currentIndex >= session.questions.length - 1;
    els.btnNextQuestion.firstElementChild.textContent = isLast
      ? 'Lihat Hasil Akhir'
      : 'Soal Berikutnya';
    els.btnNextQuestion.focus();

    announce(`${els.feedbackTitle.textContent} ${q.explanation}`);
  }

  function goToNextQuestion() {
    if (!session) return;
    if (session.currentIndex + 1 < session.questions.length) {
      session.currentIndex += 1;
      renderCurrentQuestion();
    } else {
      finishQuiz();
    }
  }

  // ==================== Results & Analytics ====================
  function getGrade(acc) {
    if (acc >= 86) return { letter: 'A', title: 'Sempurna! Siap Panen Nilai A di UAS!', msg: 'Penguasaan konsep OOP, Java, dan UML kamu sudah sangat solid. Pertahankan dengan simulasi cepat sebelum ujian.' };
    if (acc >= 81) return { letter: 'AB', title: 'Mantap! Sedikit Lagi Sempurna!', msg: 'Pemahamanmu sudah sangat kuat. Fokuskan review pada beberapa soal jebakan yang masih keliru di bawah.' };
    if (acc >= 71) return { letter: 'B', title: 'Bagus! Fondasi PBO Sudah Terbentuk', msg: 'Kamu sudah menguasai mayoritas konsep inti. Ulangi topik dengan akurasi terendah agar nilaimu tembus A.' };
    if (acc >= 61) return { letter: 'BC', title: 'Cukup Baik, Masih Bisa Ditingkatkan!', msg: 'Perhatikan kembali perbedaan keyword Java, aturan overriding/abstract, dan 6 relasi UML Class Diagram.' };
    if (acc >= 51) return { letter: 'C', title: 'Perlu Latihan Lebih Fokus Lagi', msg: 'Gunakan Mode Latihan dan fitur Cheat Sheet untuk memantapkan konsep dasar sebelum mengulang Simulasi UAS.' };
    return { letter: 'D', title: 'Yuk Bangun Pondasi dari Awal!', msg: 'Jangan khawatir! Baca ringkasan di resume_materi_uas.md lalu coba ulangi soal yang salah satu per satu.' };
  }

  function finishQuiz() {
    stopTimer();
    playTone('finish');
    updateHistoryFromSession(session);
    renderHomeHistory();

    const total = session.answers.length;
    const correct = session.answers.filter((a) => a.isCorrect).length;
    const wrong = total - correct;
    const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
    const avgTime =
      total > 0
        ? session.answers.reduce((sum, a) => sum + a.elapsedSec, 0) / total
        : 0;

    const grade = getGrade(acc);
    els.resGrade.textContent = grade.letter;
    els.resAccuracyText.textContent = `${acc}%`;
    els.resGradeRing.style.setProperty('--acc-deg', `${Math.round((acc / 100) * 360)}deg`);
    els.resModeLabel.textContent =
      session.mode === 'practice' ? 'Hasil Mode Latihan' : 'Hasil Simulasi UAS';
    els.resultsTitle.textContent = grade.title;
    els.resMessage.textContent = grade.msg;

    els.resScore.textContent = session.score.toLocaleString('id-ID');
    els.resCorrect.textContent = `${correct} / ${total}`;
    els.resWrong.textContent = String(wrong);
    els.resMaxStreak.textContent = `${session.maxStreak}🔥`;
    els.resAvgTime.textContent = `${avgTime.toFixed(1)}d`;

    els.resWrongBtnCount.textContent = String(wrong);
    els.btnRetryWrongNow.hidden = wrong === 0;

    // Topic Breakdown (sorted weakest first)
    const byTopic = new Map();
    for (const item of session.answers) {
      const t = item.question.topic;
      if (!byTopic.has(t)) byTopic.set(t, { correct: 0, total: 0 });
      const rec = byTopic.get(t);
      rec.total += 1;
      if (item.isCorrect) rec.correct += 1;
    }

    const sortedTopics = Array.from(byTopic.entries())
      .map(([topic, rec]) => ({
        topic,
        ...rec,
        pct: Math.round((rec.correct / rec.total) * 100)
      }))
      .sort((a, b) => a.pct - b.pct);

    els.topicBreakdownList.innerHTML = sortedTopics
      .map((row) => {
        const cls = row.pct < 60 ? 'low' : row.pct < 85 ? 'mid' : '';
        return `
          <div class="topic-bar-row">
            <span class="topic-bar-name">${escapeHtml(row.topic)}</span>
            <div class="topic-bar-track" aria-hidden="true">
              <div class="topic-bar-fill ${cls}" style="width: ${row.pct}%"></div>
            </div>
            <span class="topic-bar-pct">${row.pct}% (${row.correct}/${row.total})</span>
            <button type="button" class="btn btn-ghost btn-sm" data-drill-topic="${escapeHtml(row.topic)}">
              Latih Topik
            </button>
          </div>
        `;
      })
      .join('');

    els.topicBreakdownList.querySelectorAll('[data-drill-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const topic = btn.dataset.drillTopic;
        startQuiz({
          mode: 'practice',
          topics: [topic],
          count: 'all',
          timerSeconds: 60,
          shuffleQuestions: true,
          shuffleOptions: true
        });
      });
    });

    // Review counts & default tab
    els.tabCountWrong.textContent = String(wrong);
    els.tabCountAll.textContent = String(total);
    els.tabCountCorrect.textContent = String(correct);

    currentReviewFilter = wrong > 0 ? 'wrong' : 'all';
    updateReviewTabsUI();
    renderReviewList();

    showView('results');
    announce(`Kuis selesai. Skor ${session.score}, akurasi ${acc} persen, nilai ${grade.letter}.`);
  }

  function updateReviewTabsUI() {
    document.querySelectorAll('.review-tabs .tab-btn').forEach((btn) => {
      const active = btn.dataset.filter === currentReviewFilter;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function formatAnswerDisplay(ans, timedOut) {
    if (timedOut) return '<em>(Waktu habis — tidak dijawab)</em>';
    if (Array.isArray(ans)) {
      return ans.length > 0 ? ans.map(escapeHtml).join('; ') : '<em>(Tidak ada yang dipilih)</em>';
    }
    return ans ? escapeHtml(ans) : '<em>(Tidak dijawab)</em>';
  }

  function renderReviewList() {
    if (!session) return;
    const filtered = session.answers.filter((item) => {
      if (currentReviewFilter === 'wrong') return !item.isCorrect;
      if (currentReviewFilter === 'correct') return item.isCorrect;
      return true;
    });

    if (filtered.length === 0) {
      els.reviewList.innerHTML = `<p class="review-empty">Tidak ada soal pada kategori ini. Mantap! 🎉</p>`;
      return;
    }

    els.reviewList.innerHTML = filtered
      .map((item) => {
        const q = item.question;
        const origIdx = session.answers.indexOf(item) + 1;
        const statusBadge = item.isCorrect
          ? '<span class="badge" style="background:var(--correct-bg);color:var(--correct);">✅ Benar</span>'
          : item.timedOut
          ? '<span class="badge" style="background:var(--wrong-bg);color:var(--wrong);">⏰ Waktu Habis</span>'
          : '<span class="badge" style="background:var(--wrong-bg);color:var(--wrong);">❌ Salah</span>';

        const codeBlock = q.code_snippet
          ? `<div class="code-wrap" style="margin-bottom:0.85rem;"><pre class="code-block"><code>${highlightCode(q.code_snippet)}</code></pre></div>`
          : '';

        const rightAnswerStr = Array.isArray(q.correct_answer)
          ? q.correct_answer.map(escapeHtml).join('; ')
          : escapeHtml(q.correct_answer);

        const userLine = !item.isCorrect
          ? `<div class="rev-ans-line user-wrong"><strong>Jawaban Kamu:</strong> ${formatAnswerDisplay(item.userAnswer, item.timedOut)}</div>`
          : '';

        return `
          <article class="review-item ${item.isCorrect ? 'correct' : 'wrong'}">
            <div class="review-item-head">
              <strong>#${origIdx}</strong>
              ${statusBadge}
              <span class="badge badge-topic">${escapeHtml(q.topic)}</span>
            </div>
            <p class="review-q-text">${escapeHtml(q.question)}</p>
            ${codeBlock}
            <div class="review-answers">
              ${userLine}
              <div class="rev-ans-line right-ans"><strong>Jawaban Benar:</strong> ${rightAnswerStr}</div>
            </div>
            <div class="explanation-box">
              <strong>Pembahasan:</strong>
              <p>${escapeHtml(q.explanation)}</p>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // ==================== Event Bindings ====================
  function bindEvents() {
    els.btnTheme.addEventListener('click', toggleTheme);

    els.btnSound.addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      els.soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
      els.btnSound.setAttribute('aria-pressed', String(soundEnabled));
      els.btnSound.setAttribute('aria-label', soundEnabled ? 'Suara efek aktif' : 'Suara efek nonaktif');
    });

    els.btnCheatsheet.addEventListener('click', () => els.dialogCheatsheet.showModal());

    // Close dialog buttons + backdrop click
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => btn.closest('dialog')?.close());
    });
    [els.dialogCheatsheet, els.dialogQuit].forEach((dlg) => {
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close();
      });
    });

    els.brandHomeBtn.addEventListener('click', () => {
      if (!views.quiz.hidden && session) {
        els.dialogQuit.showModal();
      } else {
        showView('home');
      }
    });

    els.btnQuitQuiz.addEventListener('click', () => els.dialogQuit.showModal());
    els.btnConfirmQuit.addEventListener('click', () => {
      stopTimer();
      session = null;
      els.dialogQuit.close();
      showView('home');
    });

    els.btnResetHistory.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_HISTORY_KEY);
      } catch (_) {}
      renderHomeHistory();
      announce('Riwayat belajar lokal telah dihapus.');
    });

    // Topic quick buttons
    els.btnSelectAllTopics.addEventListener('click', () => {
      els.topicGrid.querySelectorAll('input[name="topic-filter"]').forEach((cb) => {
        cb.checked = true;
      });
      updateSelectedTopicCounts();
    });

    els.btnSelectCoreTopics.addEventListener('click', () => {
      els.topicGrid.querySelectorAll('input[name="topic-filter"]').forEach((cb) => {
        cb.checked = CORE_TOPICS.has(cb.value);
      });
      updateSelectedTopicCounts();
    });

    els.btnClearTopics.addEventListener('click', () => {
      els.topicGrid.querySelectorAll('input[name="topic-filter"]').forEach((cb) => {
        cb.checked = false;
      });
      updateSelectedTopicCounts();
    });

    // Start Quiz
    els.btnStartQuiz.addEventListener('click', () => {
      const mode = document.querySelector('input[name="quiz-mode"]:checked')?.value || 'practice';
      startQuiz({
        mode,
        topics: getSelectedTopics(),
        count: els.selectCount.value,
        timerSeconds: Number(els.selectTimer.value),
        shuffleQuestions: els.optShuffleQ.checked,
        shuffleOptions: els.optShuffleOpt.checked
      });
    });

    els.btnRetrySavedWrong.addEventListener('click', () => {
      const hist = loadHistory();
      if (hist.wrongIds.length === 0) return;
      startQuiz({
        mode: 'practice',
        specificIds: hist.wrongIds,
        count: 'all',
        timerSeconds: 60,
        shuffleQuestions: true,
        shuffleOptions: true
      });
    });

    // Gameplay actions
    els.btnSubmitMulti.addEventListener('click', handleMultiSubmit);
    els.btnNextQuestion.addEventListener('click', goToNextQuestion);
    els.btnPauseTimer.addEventListener('click', togglePauseTimer);

    // Results actions
    els.btnRetryWrongNow.addEventListener('click', () => {
      if (!session) return;
      const wrongIds = session.answers.filter((a) => !a.isCorrect).map((a) => a.question.id);
      if (wrongIds.length === 0) return;
      startQuiz({
        mode: 'practice',
        specificIds: wrongIds,
        count: 'all',
        timerSeconds: 60,
        shuffleQuestions: true,
        shuffleOptions: true
      });
    });

    els.btnPlayAgain.addEventListener('click', () => {
      if (lastConfig) startQuiz(lastConfig);
      else showView('home');
    });

    els.btnBackHome.addEventListener('click', () => showView('home'));

    // Review tabs
    document.querySelectorAll('.review-tabs .tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentReviewFilter = btn.dataset.filter;
        updateReviewTabsUI();
        renderReviewList();
      });
    });

    // Keyboard shortcuts during quiz
    document.addEventListener('keydown', (e) => {
      if (views.quiz.hidden || !session) return;
      if (els.dialogCheatsheet.open || els.dialogQuit.open) return;

      const q = session.questions[session.currentIndex];
      if (!session.answeredCurrent) {
        if (/^[1-9]$/.test(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < q.displayOptions.length) {
            if (q.type === 'single') {
              e.preventDefault();
              handleSingleAnswer(q.displayOptions[idx]);
            } else {
              const cb = document.getElementById(`opt-check-${idx}`);
              if (cb && !cb.disabled) {
                e.preventDefault();
                cb.checked = !cb.checked;
                cb.dispatchEvent(new Event('change'));
              }
            }
          }
        } else if (e.key === 'Enter' && q.type === 'multiple' && !els.btnSubmitMulti.disabled) {
          e.preventDefault();
          handleMultiSubmit();
        }
      } else if (e.key === 'Enter' && session.mode === 'practice') {
        e.preventDefault();
        goToNextQuestion();
      }
    });
  }

  // ==================== Initialization ====================
  async function init() {
    bindEvents();
    try {
      const resp = await fetch('./questions.json', { cache: 'no-store' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      allQuestions = await resp.json();
    } catch (_) {
      if (Array.isArray(window.FALLBACK_QUESTIONS)) {
        allQuestions = window.FALLBACK_QUESTIONS;
      } else {
        els.setupWarning.textContent =
          'Gagal memuat questions.json. Jalankan lewat server lokal (mis. python -m http.server).';
        els.setupWarning.hidden = false;
        els.btnStartQuiz.disabled = true;
        return;
      }
    }

    renderTopics();
    renderHomeHistory();
  }

  init();
})();
