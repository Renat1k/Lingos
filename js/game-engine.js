// LINGUA/OS · Interactive Lesson Game Engine (Duolingo-style) & Quizlet Vocab Modes
"use strict";

(function (root) {
  const GAME_STATS_KEY = "lingua_game_stats_v1";

  const STARTER_A2_WORDS = [
    { word: "actually", translation: "на самом деле", example: "Actually, I prefer tea in the morning." },
    { word: "schedule", translation: "расписание", example: "My schedule is pretty busy this week." },
    { word: "improve", translation: "улучшать", example: "I want to improve my spoken English." },
    { word: "afford", translation: "позволить себе", example: "We can't afford a new car right now." },
    { word: "experience", translation: "опыт", example: "That trip was an unforgettable experience." },
    { word: "decision", translation: "решение", example: "Making a quick decision isn't always easy." },
    { word: "remind", translation: "напоминать", example: "Please remind me to call Alex tonight." },
    { word: "habit", translation: "привычка", example: "Practicing ten minutes a day is a great habit." }
  ];

  /* ---------- Persistent Game Stats (XP, Streak, Sound) ---------- */
  function todayIso() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function loadGameStats() {
    const fallback = { xp: 0, todayXp: 0, streak: 0, lastActiveDate: "", soundOn: true, bestMatchSec: null };
    try {
      const raw = window.localStorage.getItem(GAME_STATS_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return { ...fallback, ...(parsed && typeof parsed === "object" ? parsed : {}) };
    } catch (_) {
      return fallback;
    }
  }

  function saveGameStats(stats) {
    try {
      window.localStorage.setItem(GAME_STATS_KEY, JSON.stringify(stats));
    } catch (_) { /* ignore storage errors */ }
  }

  function awardXp(amount) {
    const stats = loadGameStats();
    const today = todayIso();
    if (stats.lastActiveDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yIso = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;
      stats.streak = stats.lastActiveDate === yIso ? (stats.streak || 0) + 1 : 1;
      stats.todayXp = 0;
      stats.lastActiveDate = today;
    }
    stats.xp = (stats.xp || 0) + amount;
    stats.todayXp = (stats.todayXp || 0) + amount;
    saveGameStats(stats);
    updateTopbarGamePill();
    return stats;
  }

  function toggleSound() {
    const stats = loadGameStats();
    stats.soundOn = !stats.soundOn;
    saveGameStats(stats);
    return stats.soundOn;
  }

  function updateTopbarGamePill() {
    const pill = document.getElementById("gameStatsPill");
    if (!pill) return;
    const stats = loadGameStats();
    const streakEl = pill.querySelector("[data-gp-streak]");
    const xpEl = pill.querySelector("[data-gp-xp]");
    if (streakEl) streakEl.textContent = String(stats.streak || 0);
    if (xpEl) xpEl.textContent = String(stats.xp || 0);
  }

  /* ---------- Web Audio Sound Effects ---------- */
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, startDelay, gainVal) {
    const stats = loadGameStats();
    if (!stats.soundOn) return;
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime + (startDelay || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal || 0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch (_) { /* ignore audio errors */ }
  }

  function playTapSound() {
    playTone(520, 0.06, "triangle", 0, 0.05);
  }

  function playCorrectSound() {
    playTone(523.25, 0.14, "sine", 0, 0.09);
    playTone(659.25, 0.22, "sine", 0.09, 0.1);
  }

  function playWrongSound() {
    playTone(210, 0.16, "sawtooth", 0, 0.05);
    playTone(175, 0.2, "sawtooth", 0.1, 0.045);
  }

  function playFinishSound() {
    playTone(523.25, 0.14, "sine", 0, 0.09);
    playTone(659.25, 0.14, "sine", 0.1, 0.09);
    playTone(783.99, 0.16, "sine", 0.2, 0.09);
    playTone(1046.5, 0.34, "sine", 0.3, 0.11);
  }

  /* ---------- Speech Synthesis (TTS) ---------- */
  function speakText(text, rate) {
    if (!text || typeof window.speechSynthesis === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text));
      u.lang = "en-US";
      u.rate = Number.isFinite(rate) ? rate : 0.96;
      window.speechSynthesis.speak(u);
    } catch (_) { /* ignore TTS errors */ }
  }

  /* ---------- Utilities ---------- */
  function esc(str) {
    if (typeof escapeHtml === "function") return escapeHtml(str);
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalizeAnswer(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[.,!?;:'"’‘`—–-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /* ---------- Build Interactive Steps for Any Lesson ---------- */
  function buildLessonSteps(lesson) {
    const blocks = Array.isArray(lesson.blocks) ? lesson.blocks : [];
    const steps = [];
    const customExercises = Array.isArray(lesson.game_exercises) ? lesson.game_exercises : [];
    let customIdx = 0;

    blocks.forEach((block, bIdx) => {
      if (!block || typeof block !== "object") return;

      if (block.type === "theory") {
        steps.push({ kind: "theory", block, blockIndex: bIdx });
        // Insert a custom interactive exercise right after theory so it's never boring!
        if (customIdx < customExercises.length) {
          steps.push({ kind: customExercises[customIdx].kind, data: customExercises[customIdx] });
          customIdx++;
        } else if (Array.isArray(block.formulas) && block.formulas.length && block.formulas[0].example) {
          // Auto-synthesize a Word Bank exercise from the first formula example!
          const example = String(block.formulas[0].example).trim();
          const words = example.replace(/[.!?]+$/, "").split(/\s+/).filter(Boolean);
          if (words.length >= 4 && words.length <= 10) {
            steps.push({
              kind: "word_bank",
              data: {
                prompt: "Собери пример из правила по порядку",
                hint: block.formulas[0].note || block.formulas[0].label || "Обрати внимание на порядок слов",
                sentence: example,
                explanation: `${block.formulas[0].label || "Правило"}: ${example}`
              }
            });
          }
        }
      } else if (block.type === "dialogue") {
        steps.push({ kind: "dialogue", block, blockIndex: bIdx });
        if (customIdx < customExercises.length) {
          steps.push({ kind: customExercises[customIdx].kind, data: customExercises[customIdx] });
          customIdx++;
        }
      } else if (block.type === "reading_heavy") {
        steps.push({ kind: "reading", block, blockIndex: bIdx });
      } else if (block.type === "quiz") {
        const qs = Array.isArray(block.questions) ? block.questions : [];
        // Interleave remaining custom exercises before quiz
        while (customIdx < customExercises.length) {
          steps.push({ kind: customExercises[customIdx].kind, data: customExercises[customIdx] });
          customIdx++;
        }
        qs.slice(0, 6).forEach((q, qIdx) => {
          steps.push({ kind: "choice", question: q, qIndex: qIdx, blockIndex: bIdx });
        });
      } else if (block.type === "practice_write") {
        steps.push({ kind: "write", block, blockIndex: bIdx });
      }
    });

    while (customIdx < customExercises.length) {
      steps.push({ kind: customExercises[customIdx].kind, data: customExercises[customIdx] });
      customIdx++;
    }

    return steps;
  }

  /* ---------- Interactive Lesson Session Controller ---------- */
  let session = null;

  function mountLessonGame(lesson) {
    const layout = document.querySelector(".lesson-layout");
    if (!layout || !lesson) return;

    const steps = buildLessonSteps(lesson);
    if (!steps.length) return;

    // Create mode toggle bar above lesson-layout
    let modeBar = document.getElementById("lessonModeSwitch");
    if (!modeBar) {
      modeBar = document.createElement("div");
      modeBar.id = "lessonModeSwitch";
      modeBar.className = "lesson-mode-switch";
      modeBar.innerHTML = `
        <button class="lesson-mode-btn is-active" type="button" data-lesson-mode="game">🎮 Игровая сессия</button>
        <button class="lesson-mode-btn" type="button" data-lesson-mode="full">📖 Полный урок</button>
      `;
      layout.parentNode.insertBefore(modeBar, layout);
    }

    let gameHost = document.getElementById("lessonGameHost");
    if (!gameHost) {
      gameHost = document.createElement("div");
      gameHost.id = "lessonGameHost";
      gameHost.className = "game-session";
      layout.parentNode.insertBefore(gameHost, layout);
    }

    session = {
      lesson,
      steps,
      index: 0,
      xpEarned: 0,
      combo: 0,
      maxCombo: 0,
      correctCount: 0,
      exerciseCount: 0,
      mistakes: [],
      mode: "game",
      stepState: {}
    };

    const setMode = (mode) => {
      session.mode = mode;
      modeBar.querySelectorAll("[data-lesson-mode]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.lessonMode === mode);
      });
      if (mode === "game") {
        gameHost.hidden = false;
        layout.hidden = true;
        renderGameStep();
      } else {
        gameHost.hidden = true;
        layout.hidden = false;
      }
    };

    modeBar.onclick = (e) => {
      const btn = e.target.closest("[data-lesson-mode]");
      if (!btn) return;
      playTapSound();
      setMode(btn.dataset.lessonMode);
    };

    setMode("game");
  }

  function renderGameStep() {
    const host = document.getElementById("lessonGameHost");
    if (!host || !session) return;

    const total = session.steps.length;
    const stats = loadGameStats();

    if (session.index >= total) {
      renderGameVictory(host);
      return;
    }

    const step = session.steps[session.index];
    const pct = Math.round((session.index / total) * 100);
    const soundIcon = stats.soundOn ? "🔊" : "🔇";

    const hudHtml = `
      <div class="game-hud">
        <div class="game-progress-wrap">
          <div class="game-step-counter">
            <span>ШАГ ${session.index + 1} ИЗ ${total}</span>
            <span>${pct}%</span>
          </div>
          <div class="game-progress-track">
            <div class="game-progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
        ${session.combo >= 2 ? `<span class="game-badge is-combo">🔥 ${session.combo}x</span>` : ""}
        <span class="game-badge is-xp" data-game-hud-xp>⚡ +${session.xpEarned} XP</span>
        <button class="game-sound-btn" type="button" data-game-sound title="Звук">${soundIcon}</button>
      </div>
    `;

    let bodyHtml = "";
    if (step.kind === "theory") bodyHtml = renderTheoryStep(step);
    else if (step.kind === "dialogue") bodyHtml = renderDialogueStep(step);
    else if (step.kind === "reading") bodyHtml = renderReadingStep(step);
    else if (step.kind === "word_bank") bodyHtml = renderWordBankStep(step);
    else if (step.kind === "match_pairs") bodyHtml = renderMatchPairsStep(step);
    else if (step.kind === "fill_blank") bodyHtml = renderFillBlankStep(step);
    else if (step.kind === "listening") bodyHtml = renderListeningStep(step);
    else if (step.kind === "choice") bodyHtml = renderChoiceStep(step);
    else if (step.kind === "write") bodyHtml = renderWriteStep(step);
    else bodyHtml = renderTheoryStep(step);

    host.innerHTML = hudHtml + bodyHtml;
    if (step.kind === "reading" && typeof enhanceVocabulary === "function") {
      enhanceVocabulary();
    }
    bindGameStepEvents(host, step);
  }

  function renderTheoryStep(step) {
    const b = step.block || {};
    const rules = Array.isArray(b.rule_lines) ? b.rule_lines : [];
    const formulas = Array.isArray(b.formulas) ? b.formulas : [];
    const mistakes = Array.isArray(b.mistakes) ? b.mistakes : [];

    return `
      <div class="game-card tone-cream">
        <div class="game-card-head">
          <span class="game-type-pill">💡 ТЕОРИЯ И ГРАММАТИКА</span>
          <span class="game-eyebrow">${esc(b.nav_label || "")}</span>
        </div>
        <h2 class="game-prompt">${esc(b.title || "Ключевое правило")}</h2>
        ${b.content ? `<p class="game-hint-text" style="opacity:0.9">${esc(b.content)}</p>` : ""}

        ${rules.length ? `
          <div style="display:grid;gap:8px;margin:14px 0;">
            ${rules.map((r) => `
              <div style="padding:12px 14px;border-radius:12px;background:#ffffff;border:1.5px solid rgba(0,0,0,0.12);">
                <strong style="font-family:var(--fig-mono);font-size:12px;text-transform:uppercase;">${esc(r.prompt || "")}</strong>
                <div style="margin-top:3px;font-size:15px;">${esc(r.text || "")}</div>
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${formulas.length ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:14px 0;">
            ${formulas.map((f) => `
              <div style="padding:14px 16px;border-radius:14px;background:#ffffff;border:1.5px solid #000;">
                <div style="font-family:var(--fig-mono);font-size:11px;font-weight:700;text-transform:uppercase;opacity:0.7;">${esc(f.label || "")}</div>
                <div style="font-family:var(--fig-mono);font-weight:700;margin:6px 0;font-size:14px;">${esc(f.structure || "")}</div>
                ${f.example ? `
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid rgba(0,0,0,0.1);">
                    <span style="font-weight:600;font-size:14px;">${esc(f.example)}</span>
                    <button type="button" class="game-sound-btn" data-speak="${esc(f.example)}" title="Прослушать">🔊</button>
                  </div>
                ` : ""}
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${mistakes.length ? `
          <div style="display:grid;gap:8px;margin:14px 0;">
            ${mistakes.slice(0, 3).map((m) => `
              <div style="padding:12px 14px;border-radius:12px;background:#ffffff;border:1.5px solid rgba(0,0,0,0.12);font-size:14px;">
                <div style="color:#e11d48 !important;text-decoration:line-through;">✗ ${esc(m.bad || "")}</div>
                <div style="color:#1ea64a !important;font-weight:700;margin-top:3px;">✓ ${esc(m.good || "")}</div>
                ${m.why ? `<div style="margin-top:4px;opacity:0.75;font-size:13px;">${esc(m.why)}</div>` : ""}
              </div>
            `).join("")}
          </div>
        ` : ""}

        ${b.tip ? `<div style="margin-top:14px;padding:12px 16px;border-radius:12px;background:var(--fig-lime);border:1.5px solid rgba(0,0,0,0.12);font-size:14px;font-weight:500;">⚡ ${esc(b.tip)}</div>` : ""}

        <div class="game-footer">
          ${session.index > 0 ? `<button class="btn btn-secondary" type="button" data-game-prev>← Назад</button>` : `<span></span>`}
          <button class="btn btn-primary" type="button" data-game-next>Понятно, дальше →</button>
        </div>
      </div>
    `;
  }

  function stripHtml(html) {
    return String(html || "")
      .replace(/<\/p>\s*<p[^>]*>/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderDialogueStep(step) {
    const b = step.block || {};
    const participants = Array.isArray(b.participants) ? b.participants : [];
    const byId = Object.fromEntries(participants.map((p) => [p.id, p.name || p.id]));
    const rawLines = Array.isArray(b.lines) && b.lines.length
      ? b.lines
      : Array.isArray(b.messages) ? b.messages : [];
    const lines = rawLines.map((l) => ({
      speaker: l.speaker || byId[l.from] || l.from || "Speaker",
      text: l.text || l.line || "",
      translation: l.translation || l.note || ""
    }));
    const fullText = lines.map((l) => stripHtml(l.text)).filter(Boolean).join(". ");
    return `
      <div class="game-card tone-coral">
        <div class="game-card-head">
          <span class="game-type-pill">💬 ЖИВОЙ РАЗГОВОР</span>
          ${fullText ? `<button class="audio-play-slow" type="button" data-speak="${esc(fullText)}">🔊 Слушать весь диалог</button>` : ""}
        </div>
        <h2 class="game-prompt">${esc(b.title || "Живой диалог")}</h2>
        ${b.context || b.scene ? `<p class="game-hint-text">${esc(b.context || b.scene)}</p>` : ""}
        <div style="display:grid;gap:10px;margin:16px 0;">
          ${lines.map((l) => `
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:14px 16px;border-radius:16px;background:#ffffff;border:1.5px solid rgba(0,0,0,0.12);">
              <div>
                <div style="font-family:var(--fig-mono);font-size:11px;font-weight:700;text-transform:uppercase;opacity:0.65;">${esc(l.speaker)}</div>
                <div style="font-size:16px;font-weight:600;margin-top:4px;">${esc(stripHtml(l.text))}</div>
                ${l.translation ? `<div style="font-size:13px;opacity:0.7;margin-top:4px;">${esc(l.translation)}</div>` : ""}
              </div>
              <button type="button" class="game-sound-btn" data-speak="${esc(stripHtml(l.text))}" title="Озвучить реплику">🔊</button>
            </div>
          `).join("")}
        </div>
        <div class="game-footer">
          ${session.index > 0 ? `<button class="btn btn-secondary" type="button" data-game-prev>← Назад</button>` : `<span></span>`}
          <button class="btn btn-primary" type="button" data-game-next>Продолжить →</button>
        </div>
      </div>
    `;
  }

  function renderReadingStep(step) {
    const b = step.block || {};
    const rawHtml = String(b.text || "");
    const hasHtmlTags = /<(p|br|span|strong|em|b|i|ul|ol|li)\b/i.test(rawHtml);
    const renderedBody = hasHtmlTags
      ? (typeof decorateGlossary === "function" ? decorateGlossary(rawHtml, b.glossary) : rawHtml)
      : rawHtml.split(/\n+/).filter(Boolean).map((p) => `<p style="margin:0 0 12px;">${esc(p)}</p>`).join("");
    const plainSpeech = stripHtml(rawHtml);
    return `
      <div class="game-card tone-cream">
        <div class="game-card-head">
          <span class="game-type-pill">📖 МИНИ-ИСТОРИЯ</span>
          ${plainSpeech ? `<button class="audio-play-slow" type="button" data-speak="${esc(plainSpeech)}">🔊 Слушать историю</button>` : ""}
        </div>
        <h2 class="game-prompt">${esc(b.title || "История в контексте")}</h2>
        ${b.intro ? `<p class="game-hint-text">${esc(b.intro)}</p>` : ""}
        <div class="reading-prose" style="padding:18px 20px;border-radius:16px;background:#ffffff;border:1.5px solid rgba(0,0,0,0.12);line-height:1.7;font-size:16px;color:#000;">
          ${renderedBody}
        </div>
        <div class="game-footer">
          ${session.index > 0 ? `<button class="btn btn-secondary" type="button" data-game-prev>← Назад</button>` : `<span></span>`}
          <button class="btn btn-primary" type="button" data-game-next>Дальше →</button>
        </div>
      </div>
    `;
  }

  function renderWordBankStep(step) {
    const d = step.data;
    const rawWords = Array.isArray(d.words) && d.words.length
      ? d.words
      : String(d.sentence || "").replace(/[.!?]+$/, "").split(/\s+/).filter(Boolean);
    const distractors = Array.isArray(d.distractors) ? d.distractors : [];
    const pool = shuffle([...rawWords, ...distractors]).map((w, idx) => ({ id: idx, text: w }));

    session.stepState = {
      pool,
      selected: [],
      checked: false,
      target: normalizeAnswer(d.sentence || rawWords.join(" "))
    };

    return `
      <div class="game-card tone-lilac">
        <div class="game-card-head">
          <span class="game-type-pill">🧩 СБОРКА ФРАЗЫ</span>
          ${d.sentence ? `<button class="audio-play-slow" type="button" data-speak="${esc(d.sentence)}">🔊 Подсказка на слух</button>` : ""}
        </div>
        <h2 class="game-prompt">${esc(d.prompt || "Собери правильное предложение")}</h2>
        ${d.hint ? `<p class="game-hint-text">${esc(d.hint)}</p>` : ""}

        <div class="wb-answer-zone" data-wb-answer>
          <span class="wb-placeholder">Нажимай на слова ниже, чтобы собрать фразу…</span>
        </div>

        <div class="wb-bank" data-wb-bank>
          ${pool.map((item) => `<button type="button" class="wb-chip" data-wb-id="${item.id}">${esc(item.text)}</button>`).join("")}
        </div>

        <div data-game-feedback-slot></div>

        <div class="game-footer">
          <button class="btn btn-secondary" type="button" data-wb-clear>Сбросить</button>
          <button class="btn btn-primary" type="button" data-game-check disabled>Проверить</button>
        </div>
      </div>
    `;
  }

  function renderMatchPairsStep(step) {
    const d = step.data;
    const pairs = Array.isArray(d.pairs) ? d.pairs : [];
    const left = shuffle(pairs.map((p, i) => ({ id: i, text: p.en })));
    const right = shuffle(pairs.map((p, i) => ({ id: i, text: p.ru })));

    session.stepState = {
      selectedLeft: null,
      selectedRight: null,
      matched: new Set(),
      total: pairs.length,
      hadMistake: false
    };

    return `
      <div class="game-card">
        <div class="game-card-head">
          <span class="game-type-pill">🔗 НАЙДИ ПАРУ</span>
          <span class="game-eyebrow">${pairs.length} ПАР</span>
        </div>
        <h2 class="game-prompt">${esc(d.prompt || "Соедини английскую фразу и перевод")}</h2>
        <p class="game-hint-text">Нажми сначала слева, потом на подходящую пару справа.</p>

        <div class="match-grid">
          <div class="match-col" data-match-col="left">
            ${left.map((item) => `<button type="button" class="match-tile" data-match-side="left" data-match-id="${item.id}">${esc(item.text)}</button>`).join("")}
          </div>
          <div class="match-col" data-match-col="right">
            ${right.map((item) => `<button type="button" class="match-tile" data-match-side="right" data-match-id="${item.id}">${esc(item.text)}</button>`).join("")}
          </div>
        </div>

        <div data-game-feedback-slot></div>

        <div class="game-footer">
          ${session.index > 0 ? `<button class="btn btn-secondary" type="button" data-game-prev>← Назад</button>` : `<span></span>`}
          <button class="btn btn-primary" type="button" data-game-next disabled>Дальше →</button>
        </div>
      </div>
    `;
  }

  function renderFillBlankStep(step) {
    const d = step.data;
    const parts = String(d.template || "___").split("___");
    session.stepState = { checked: false };

    return `
      <div class="game-card tone-cream">
        <div class="game-card-head">
          <span class="game-type-pill">✍️ ЗАПОЛНИ ПРОПУСК</span>
          ${d.full_sentence ? `<button class="audio-play-slow" type="button" data-speak="${esc(d.full_sentence)}">🔊 Прослушать</button>` : ""}
        </div>
        <h2 class="game-prompt">${esc(d.prompt || "Впиши правильную форму слова")}</h2>
        ${d.hint ? `<p class="game-hint-text">Подсказка: ${esc(d.hint)}</p>` : ""}

        <div class="fill-sentence">
          ${esc(parts[0])}<input type="text" class="fill-input" data-fill-input autocomplete="off" spellcheck="false" placeholder="..." />${esc(parts[1] || "")}
        </div>

        <div data-game-feedback-slot></div>

        <div class="game-footer">
          ${session.index > 0 ? `<button class="btn btn-secondary" type="button" data-game-prev>← Назад</button>` : `<span></span>`}
          <button class="btn btn-primary" type="button" data-game-check>Проверить</button>
        </div>
      </div>
    `;
  }

  function renderListeningStep(step) {
    const d = step.data;
    const options = Array.isArray(d.options) ? d.options : [];
    session.stepState = { selected: null, checked: false };

    return `
      <div class="game-card tone-coral">
        <div class="game-card-head">
          <span class="game-type-pill">🎧 АУДИРОВАНИЕ</span>
        </div>
        <h2 class="game-prompt">${esc(d.prompt || "Послушай фразу и выбери, что ты услышал")}</h2>

        <div class="audio-listen-box">
          <button type="button" class="audio-play-big" data-speak="${esc(d.audio_text || "")}">🔊 Прослушать</button>
          <button type="button" class="audio-play-slow" data-speak-slow="${esc(d.audio_text || "")}">🐢 Медленно (0.75x)</button>
        </div>

        <div class="game-choices">
          ${options.map((opt, idx) => `
            <button type="button" class="game-choice-btn" data-choice-idx="${idx}">
              <span class="game-choice-key">${idx + 1}</span>
              <span>${esc(opt)}</span>
            </button>
          `).join("")}
        </div>

        <div data-game-feedback-slot></div>

        <div class="game-footer">
          ${session.index > 0 ? `<button class="btn btn-secondary" type="button" data-game-prev>← Назад</button>` : `<span></span>`}
          <button class="btn btn-primary" type="button" data-game-next disabled>Дальше →</button>
        </div>
      </div>
    `;
  }

  function renderChoiceStep(step) {
    const q = step.question || {};
    const options = Array.isArray(q.options) ? q.options : [];
    session.stepState = { checked: false };

    return `
      <div class="game-card">
        <div class="game-card-head">
          <span class="game-type-pill">⚡ ПРОВЕРКА ЗНАНИЙ</span>
        </div>
        <h2 class="game-prompt">${esc(q.question || q.prompt || "Выбери правильный вариант")}</h2>

        <div class="game-choices">
          ${options.map((opt, idx) => `
            <button type="button" class="game-choice-btn" data-choice-idx="${idx}">
              <span class="game-choice-key">${String.fromCharCode(65 + idx)}</span>
              <span>${esc(opt)}</span>
            </button>
          `).join("")}
        </div>

        <div data-game-feedback-slot></div>

        <div class="game-footer">
          ${session.index > 0 ? `<button class="btn btn-secondary" type="button" data-game-prev>← Назад</button>` : `<span></span>`}
          <button class="btn btn-primary" type="button" data-game-next disabled>Дальше →</button>
        </div>
      </div>
    `;
  }

  function renderWriteStep(step) {
    const b = step.block || {};
    const key = `lingua_game_write_${session.lesson.id}_${step.blockIndex}`;
    let saved = "";
    try { saved = window.localStorage.getItem(key) || ""; } catch (_) {}

    return `
      <div class="game-card tone-mint">
        <div class="game-card-head">
          <span class="game-type-pill">✍️ ПРАКТИКА ПИСЬМА</span>
        </div>
        <h2 class="game-prompt">${esc(b.title || "Напиши свой ответ")}</h2>
        ${b.prompt || b.instruction ? `<p class="game-hint-text">${esc(b.prompt || b.instruction)}</p>` : ""}
        <textarea class="practice-textarea" data-game-write-input rows="4" placeholder="Напиши 2–3 предложения на английском..." style="width:100%;padding:14px;border-radius:14px;border:1.5px solid #000;background:#fff;color:#000;font:500 15px var(--fig-sans);">${esc(saved)}</textarea>
        <div data-game-feedback-slot></div>
        <div class="game-footer">
          ${session.index > 0 ? `<button class="btn btn-secondary" type="button" data-game-prev>← Назад</button>` : `<span></span>`}
          <button class="btn btn-primary" type="button" data-game-write-save>Сохранить и продолжить (+15 XP) →</button>
        </div>
      </div>
    `;
  }

  function recordResult(isCorrect, label, explanation) {
    session.exerciseCount++;
    let earned = 0;
    if (isCorrect) {
      session.correctCount++;
      session.combo++;
      if (session.combo > session.maxCombo) session.maxCombo = session.combo;
      earned = session.combo >= 3 ? 15 : 10;
      session.xpEarned += earned;
      awardXp(earned);
      playCorrectSound();
      const hudXp = document.querySelector("[data-game-hud-xp]");
      if (hudXp) hudXp.textContent = `⚡ +${session.xpEarned} XP`;
    } else {
      session.combo = 0;
      session.mistakes.push({ label, explanation });
      playWrongSound();
    }
    return earned;
  }

  function showStepFeedback(host, isCorrect, title, detail) {
    const slot = host.querySelector("[data-game-feedback-slot]");
    if (!slot) return;
    slot.innerHTML = `
      <div class="game-feedback ${isCorrect ? "is-correct" : "is-wrong"}">
        <div>
          <strong>${isCorrect ? "✓ " : "✗ "}${esc(title)}</strong>
          ${detail ? `<p>${esc(detail)}</p>` : ""}
        </div>
      </div>
    `;
  }

  function bindGameStepEvents(host, step) {
    host.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => speakText(btn.dataset.speak, 0.96));
    });
    host.querySelectorAll("[data-speak-slow]").forEach((btn) => {
      btn.addEventListener("click", () => speakText(btn.dataset.speakSlow, 0.72));
    });

    const soundBtn = host.querySelector("[data-game-sound]");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        const on = toggleSound();
        soundBtn.textContent = on ? "🔊" : "🔇";
        if (on) playTapSound();
      });
    }

    const prevBtn = host.querySelector("[data-game-prev]");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        playTapSound();
        session.index = Math.max(0, session.index - 1);
        renderGameStep();
      });
    }

    const nextBtn = host.querySelector("[data-game-next]");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        playTapSound();
        session.index++;
        renderGameStep();
      });
    }

    // WORD BANK LOGIC
    if (step.kind === "word_bank") {
      const answerZone = host.querySelector("[data-wb-answer]");
      const bankZone = host.querySelector("[data-wb-bank]");
      const checkBtn = host.querySelector("[data-game-check]");
      const clearBtn = host.querySelector("[data-wb-clear]");

      const syncWordBank = () => {
        const { selected, pool } = session.stepState;
        if (!selected.length) {
          answerZone.innerHTML = `<span class="wb-placeholder">Нажимай на слова ниже, чтобы собрать фразу…</span>`;
        } else {
          answerZone.innerHTML = selected
            .map((id) => {
              const item = pool.find((p) => p.id === id);
              return `<button type="button" class="wb-chip in-answer" data-wb-remove="${id}">${esc(item.text)}</button>`;
            })
            .join("");
        }
        bankZone.querySelectorAll("[data-wb-id]").forEach((btn) => {
          const used = selected.includes(Number(btn.dataset.wbId));
          btn.classList.toggle("is-used", used);
          btn.disabled = used || session.stepState.checked;
        });
        checkBtn.disabled = selected.length === 0;
      };

      bankZone.addEventListener("click", (e) => {
        if (session.stepState.checked) return;
        const btn = e.target.closest("[data-wb-id]");
        if (!btn || btn.disabled) return;
        playTapSound();
        session.stepState.selected.push(Number(btn.dataset.wbId));
        syncWordBank();
      });

      answerZone.addEventListener("click", (e) => {
        if (session.stepState.checked) return;
        const btn = e.target.closest("[data-wb-remove]");
        if (!btn) return;
        playTapSound();
        const id = Number(btn.dataset.wbRemove);
        session.stepState.selected = session.stepState.selected.filter((x) => x !== id);
        syncWordBank();
      });

      clearBtn.addEventListener("click", () => {
        if (session.stepState.checked) return;
        playTapSound();
        session.stepState.selected = [];
        syncWordBank();
      });

      checkBtn.addEventListener("click", () => {
        if (session.stepState.checked) {
          session.index++;
          renderGameStep();
          return;
        }
        session.stepState.checked = true;
        const built = session.stepState.selected
          .map((id) => session.stepState.pool.find((p) => p.id === id).text)
          .join(" ");
        const ok = normalizeAnswer(built) === session.stepState.target;
        const earned = recordResult(ok, step.data.sentence, step.data.explanation || `Правильно: ${step.data.sentence}`);
        showStepFeedback(
          host,
          ok,
          ok ? `Отлично! Точно в цель (+${earned} XP)` : "Почти! Вот правильный порядок:",
          ok ? (step.data.explanation || step.data.sentence) : `${step.data.sentence}${step.data.explanation ? " — " + step.data.explanation : ""}`
        );
        if (step.data.sentence) speakText(step.data.sentence, 0.95);
        checkBtn.textContent = "Дальше →";
        checkBtn.disabled = false;
        clearBtn.hidden = true;
        syncWordBank();
      });
    }

    // MATCH PAIRS LOGIC
    if (step.kind === "match_pairs") {
      const tryPair = () => {
        const st = session.stepState;
        if (st.selectedLeft === null || st.selectedRight === null) return;
        const leftBtn = host.querySelector(`[data-match-side="left"][data-match-id="${st.selectedLeft}"]`);
        const rightBtn = host.querySelector(`[data-match-side="right"][data-match-id="${st.selectedRight}"]`);
        if (st.selectedLeft === st.selectedRight) {
          playCorrectSound();
          st.matched.add(st.selectedLeft);
          leftBtn.classList.remove("is-selected");
          rightBtn.classList.remove("is-selected");
          leftBtn.classList.add("is-matched");
          rightBtn.classList.add("is-matched");
          leftBtn.disabled = true;
          rightBtn.disabled = true;
          if (st.matched.size === st.total) {
            recordResult(!st.hadMistake, "Пары слов", "Все пары найдены!");
            showStepFeedback(host, true, "Все пары собраны! (+XP)", "Отличная работа со словарным запасом.");
            nextBtn.disabled = false;
          }
        } else {
          playWrongSound();
          st.hadMistake = true;
          leftBtn.classList.add("is-wrong");
          rightBtn.classList.add("is-wrong");
          window.setTimeout(() => {
            leftBtn.classList.remove("is-selected", "is-wrong");
            rightBtn.classList.remove("is-selected", "is-wrong");
          }, 380);
        }
        st.selectedLeft = null;
        st.selectedRight = null;
      };

      host.querySelectorAll("[data-match-side]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.disabled) return;
          playTapSound();
          const side = btn.dataset.matchSide;
          const id = Number(btn.dataset.matchId);
          host.querySelectorAll(`[data-match-side="${side}"]`).forEach((b) => b.classList.remove("is-selected"));
          btn.classList.add("is-selected");
          if (side === "left") {
            session.stepState.selectedLeft = id;
            speakText(btn.textContent, 0.96);
          } else {
            session.stepState.selectedRight = id;
          }
          tryPair();
        });
      });
    }

    // FILL BLANK LOGIC
    if (step.kind === "fill_blank") {
      const input = host.querySelector("[data-fill-input]");
      const checkBtn = host.querySelector("[data-game-check]");
      const runCheck = () => {
        if (session.stepState.checked) {
          session.index++;
          renderGameStep();
          return;
        }
        const val = normalizeAnswer(input.value);
        if (!val) {
          input.focus();
          return;
        }
        session.stepState.checked = true;
        input.disabled = true;
        const accepted = Array.isArray(step.data.answers) ? step.data.answers : [step.data.answer];
        const ok = accepted.some((a) => normalizeAnswer(a) === val);
        recordResult(ok, step.data.full_sentence || step.data.template, step.data.explanation || `Ответ: ${accepted[0]}`);
        showStepFeedback(
          host,
          ok,
          ok ? "Верно! (+XP)" : `Правильный ответ: ${accepted[0]}`,
          step.data.explanation || step.data.full_sentence || ""
        );
        if (step.data.full_sentence) speakText(step.data.full_sentence, 0.95);
        checkBtn.textContent = "Дальше →";
      };

      checkBtn.addEventListener("click", runCheck);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          runCheck();
        }
      });
      window.setTimeout(() => input.focus(), 60);
    }

    // CHOICE & LISTENING LOGIC
    if (step.kind === "choice" || step.kind === "listening") {
      const correctIdx = step.kind === "choice"
        ? Number(step.question.correct ?? step.question.answer ?? 0)
        : Number(step.data.correct ?? 0);
      const explanation = step.kind === "choice" ? step.question.explanation : step.data.explanation;
      const label = step.kind === "choice" ? step.question.question : step.data.audio_text;

      host.querySelectorAll("[data-choice-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (session.stepState.checked) return;
          session.stepState.checked = true;
          const picked = Number(btn.dataset.choiceIdx);
          const ok = picked === correctIdx;
          host.querySelectorAll("[data-choice-idx]").forEach((b) => {
            b.disabled = true;
            const idx = Number(b.dataset.choiceIdx);
            if (idx === correctIdx) b.classList.add("is-correct");
            else if (idx === picked && !ok) b.classList.add("is-wrong");
          });
          recordResult(ok, label, explanation || "");
          showStepFeedback(host, ok, ok ? "Правильно! (+XP)" : "Не совсем так", explanation || "");
          nextBtn.disabled = false;
        });
      });
    }

    // WRITE STEP LOGIC
    if (step.kind === "write") {
      const textarea = host.querySelector("[data-game-write-input]");
      const saveBtn = host.querySelector("[data-game-write-save]");
      const key = `lingua_game_write_${session.lesson.id}_${step.blockIndex}`;
      saveBtn.addEventListener("click", () => {
        const text = (textarea.value || "").trim();
        try { window.localStorage.setItem(key, text); } catch (_) {}
        if (text.length >= 6) {
          session.xpEarned += 15;
          awardXp(15);
          playCorrectSound();
        } else {
          playTapSound();
        }
        session.index++;
        renderGameStep();
      });
    }
  }

  function renderGameVictory(host) {
    playFinishSound();
    const accuracy = session.exerciseCount
      ? Math.round((session.correctCount / session.exerciseCount) * 100)
      : 100;
    const stats = loadGameStats();

    host.innerHTML = `
      <div class="game-finish-hero">
        <span class="game-type-pill" style="background:var(--fig-magenta);color:#fff !important;">🏆 УРОК ПРОЙДЕН</span>
        <h2>Отличная тренировка!</h2>
        <p>${esc(session.lesson.title)} — завершено. Серия дней: <strong>🔥 ${stats.streak || 1}</strong>. Так держать!</p>
        <div class="game-finish-stats">
          <div class="game-finish-stat">
            <strong>+${session.xpEarned}</strong>
            <span>XP ЗАРАБОТАНО</span>
          </div>
          <div class="game-finish-stat">
            <strong>${accuracy}%</strong>
            <span>ТОЧНОСТЬ</span>
          </div>
          <div class="game-finish-stat">
            <strong>${session.maxCombo}x</strong>
            <span>МАКС. КОМБО</span>
          </div>
        </div>
        ${session.mistakes.length ? `
          <div style="text-align:left;background:rgba(255,255,255,0.08);border-radius:16px;padding:16px 20px;margin-bottom:22px;">
            <strong style="display:block;margin-bottom:8px;color:var(--fig-coral);">Что стоит повторить (${session.mistakes.length}):</strong>
            ${session.mistakes.slice(0, 4).map((m) => `
              <div style="font-size:14px;margin-bottom:6px;color:rgba(255,255,255,0.9);">• <b>${esc(m.label)}</b>${m.explanation ? ` — ${esc(m.explanation)}` : ""}</div>
            `).join("")}
          </div>
        ` : ""}
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
          <button class="btn btn-figma-magenta" type="button" data-game-replay>↻ Пройти ещё раз</button>
          <a class="btn btn-primary" href="#dashboard" style="background:#fff !important;color:#000 !important;">К списку уроков →</a>
        </div>
      </div>
    `;

    const replayBtn = host.querySelector("[data-game-replay]");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        playTapSound();
        mountLessonGame(session.lesson);
      });
    }
  }

  /* ==========================================================================
     QUIZLET-STYLE VOCABULARY MODES (FLASHCARDS + MATCH GAME)
     ========================================================================== */
  function getPlayableVocabWords() {
    const userWords = (typeof state !== "undefined" && Array.isArray(state.vocab))
      ? state.vocab.filter((w) => w && w.word && (w.translation || w.meaning || w.definition))
      : [];
    const normalized = userWords.map((w) => ({
      word: String(w.word).trim(),
      translation: String(w.translation || w.meaning || w.definition).trim(),
      example: String(w.context || w.example || "").trim()
    }));
    if (normalized.length >= 4) return normalized;
    return [...normalized, ...STARTER_A2_WORDS];
  }

  function mountVocabQuizletModes() {
    const hub = document.querySelector(".vocab-hub");
    if (!hub || document.getElementById("qzVocabBanner")) return;

    const hero = hub.querySelector(".dashboard-hero");
    const banner = document.createElement("div");
    banner.id = "qzVocabBanner";
    banner.className = "qz-banner";
    banner.innerHTML = `
      <div>
        <span class="game-type-pill" style="margin-bottom:8px;">QUIZLET STUDIO</span>
        <h3>Тренируй слова как в игре</h3>
        <p>Переворачивай флеш-карточки с озвучкой или сыграй в «Найди пару» на скорость.</p>
      </div>
      <div class="qz-banner-actions">
        <button class="btn btn-primary" type="button" data-qz-open="flashcards">🃏 Флеш-карточки</button>
        <button class="btn btn-figma-magenta" type="button" data-qz-open="match">⚡ Найди пару</button>
      </div>
    `;

    const stage = document.createElement("div");
    stage.id = "qzVocabStage";
    stage.className = "qz-stage";
    stage.hidden = true;

    if (hero && hero.nextSibling) {
      hub.insertBefore(banner, hero.nextSibling);
      hub.insertBefore(stage, banner.nextSibling);
    } else {
      hub.prepend(stage);
      hub.prepend(banner);
    }

    banner.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-qz-open]");
      if (!btn) return;
      playTapSound();
      stage.hidden = false;
      if (btn.dataset.qzOpen === "flashcards") startQuizletFlashcards(stage);
      else startQuizletMatch(stage);
      stage.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  function startQuizletFlashcards(stage) {
    const deck = shuffle(getPlayableVocabWords()).slice(0, 12);
    let idx = 0;
    let known = 0;

    const renderCard = () => {
      if (idx >= deck.length) {
        playFinishSound();
        stage.innerHTML = `
          <div style="text-align:center;padding:14px 0;">
            <span class="game-type-pill" style="background:var(--fig-success);color:#fff !important;">ГОТОВО</span>
            <h3 style="margin:12px 0 6px;font-size:24px;">Раунд карточек завершён!</h3>
            <p style="margin:0 0 18px;color:var(--muted);">Уверенно знаешь: <strong>${known} из ${deck.length}</strong> слов.</p>
            <div class="qz-controls">
              <button class="btn btn-primary" type="button" data-qz-restart>↻ Новый раунд</button>
              <button class="btn btn-secondary" type="button" data-qz-close>Закрыть</button>
            </div>
          </div>
        `;
        stage.querySelector("[data-qz-restart]").onclick = () => startQuizletFlashcards(stage);
        stage.querySelector("[data-qz-close]").onclick = () => { stage.hidden = true; };
        return;
      }

      const item = deck[idx];
      stage.innerHTML = `
        <div class="qz-stage-head">
          <span class="game-type-pill">🃏 ФЛЕШ-КАРТОЧКА ${idx + 1} / ${deck.length}</span>
          <button class="btn btn-quiet" type="button" data-qz-close>✕ Закрыть</button>
        </div>
        <div class="qz-flip-scene">
          <div class="qz-flip-card" data-qz-flip>
            <div class="qz-flip-face qz-flip-front">
              <span class="game-eyebrow" style="color:#000 !important;">НАЖМИ, ЧТОБЫ ПЕРЕВЕРНУТЬ</span>
              <div class="qz-flip-word">${esc(item.word)}</div>
              <button class="audio-play-slow" type="button" data-qz-speak style="margin-top:10px;">🔊 Произнести</button>
            </div>
            <div class="qz-flip-face qz-flip-back">
              <span class="game-eyebrow" style="color:#000 !important;">ПЕРЕВОД</span>
              <div class="qz-flip-word">${esc(item.translation)}</div>
              ${item.example ? `<p class="qz-flip-sub">${esc(item.example)}</p>` : ""}
            </div>
          </div>
        </div>
        <div class="qz-controls">
          <button class="btn btn-secondary" type="button" data-qz-again>🔁 Ещё повторить</button>
          <button class="btn btn-primary" type="button" data-qz-know>✓ Знаю (+5 XP)</button>
        </div>
      `;

      const card = stage.querySelector("[data-qz-flip]");
      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-qz-speak]")) return;
        playTapSound();
        card.classList.toggle("is-flipped");
      });
      stage.querySelector("[data-qz-speak]").addEventListener("click", (e) => {
        e.stopPropagation();
        speakText(item.word, 0.94);
      });
      stage.querySelector("[data-qz-again]").addEventListener("click", () => {
        playTapSound();
        idx++;
        renderCard();
      });
      stage.querySelector("[data-qz-know]").addEventListener("click", () => {
        known++;
        awardXp(5);
        playCorrectSound();
        idx++;
        renderCard();
      });
      stage.querySelector("[data-qz-close]").addEventListener("click", () => { stage.hidden = true; });
    };

    renderCard();
  }

  function startQuizletMatch(stage) {
    const words = shuffle(getPlayableVocabWords()).slice(0, 6);
    const tiles = shuffle([
      ...words.map((w, i) => ({ pairId: i, side: "en", text: w.word })),
      ...words.map((w, i) => ({ pairId: i, side: "ru", text: w.translation }))
    ]);

    let first = null;
    let matchedCount = 0;
    const startedAt = Date.now();
    let timerId = null;

    stage.innerHTML = `
      <div class="qz-stage-head">
        <span class="game-type-pill">⚡ НАЙДИ ПАРУ</span>
        <span class="game-badge is-xp" data-qz-timer>⏱ 0.0s</span>
        <button class="btn btn-quiet" type="button" data-qz-close>✕ Закрыть</button>
      </div>
      <div class="qz-match-board">
        ${tiles.map((t, i) => `<button type="button" class="qz-match-card" data-tile-idx="${i}" data-pair-id="${t.pairId}" data-side="${t.side}">${esc(t.text)}</button>`).join("")}
      </div>
    `;

    const timerEl = stage.querySelector("[data-qz-timer]");
    timerId = window.setInterval(() => {
      if (!document.body.contains(timerEl)) {
        window.clearInterval(timerId);
        return;
      }
      timerEl.textContent = `⏱ ${((Date.now() - startedAt) / 1000).toFixed(1)}s`;
    }, 100);

    stage.querySelector("[data-qz-close]").onclick = () => {
      window.clearInterval(timerId);
      stage.hidden = true;
    };

    stage.querySelectorAll(".qz-match-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.classList.contains("is-matched") || btn === first) return;
        playTapSound();
        if (btn.dataset.side === "en") speakText(btn.textContent, 0.96);
        btn.classList.add("is-selected");

        if (!first) {
          first = btn;
          return;
        }

        const prev = first;
        first = null;
        if (prev.dataset.pairId === btn.dataset.pairId && prev.dataset.side !== btn.dataset.side) {
          playCorrectSound();
          prev.classList.remove("is-selected");
          btn.classList.remove("is-selected");
          prev.classList.add("is-matched");
          btn.classList.add("is-matched");
          matchedCount++;
          if (matchedCount === words.length) {
            window.clearInterval(timerId);
            const sec = ((Date.now() - startedAt) / 1000).toFixed(1);
            awardXp(25);
            playFinishSound();
            stage.innerHTML = `
              <div style="text-align:center;padding:16px 0;">
                <span class="game-type-pill" style="background:var(--fig-magenta);color:#fff !important;">🏆 РЕКОРД!</span>
                <h3 style="margin:12px 0 6px;font-size:26px;">Все 6 пар за ${sec} сек!</h3>
                <p style="margin:0 0 18px;color:var(--muted);">Ты получил <strong>+25 XP</strong>.</p>
                <div class="qz-controls">
                  <button class="btn btn-primary" type="button" data-qz-again>↻ Сыграть ещё</button>
                  <button class="btn btn-secondary" type="button" data-qz-close>Закрыть</button>
                </div>
              </div>
            `;
            stage.querySelector("[data-qz-again]").onclick = () => startQuizletMatch(stage);
            stage.querySelector("[data-qz-close]").onclick = () => { stage.hidden = true; };
          }
        } else {
          playWrongSound();
          prev.classList.add("is-wrong");
          btn.classList.add("is-wrong");
          window.setTimeout(() => {
            prev.classList.remove("is-selected", "is-wrong");
            btn.classList.remove("is-selected", "is-wrong");
          }, 360);
        }
      });
    });
  }

  /* ---------- Quick Theme Toggle & Boot ---------- */
  function initQuickControls() {
    updateTopbarGamePill();
    const toggleBtn = document.getElementById("quickThemeToggle");
    if (toggleBtn) {
      const syncIcon = () => {
        const isDark = document.documentElement.dataset.theme === "dark";
        toggleBtn.textContent = isDark ? "☀️" : "🌙";
        toggleBtn.setAttribute("aria-label", isDark ? "Переключить на светлую тему" : "Переключить на тёмную тему");
      };
      syncIcon();
      toggleBtn.addEventListener("click", () => {
        playTapSound();
        const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
        document.documentElement.classList.add("theme-switching");
        if (typeof state !== "undefined" && state.settings) {
          state.settings.theme = next;
          if (typeof persistSettings === "function") persistSettings();
          if (typeof applySettings === "function") applySettings();
        } else {
          document.documentElement.dataset.theme = next;
        }
        void document.documentElement.offsetHeight;
        window.requestAnimationFrame(() => document.documentElement.classList.remove("theme-switching"));
        syncIcon();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initQuickControls);
  } else {
    initQuickControls();
  }

  root.LinguaGame = {
    mountLessonGame,
    mountVocabQuizletModes,
    awardXp,
    updateTopbarGamePill,
    loadGameStats
  };
})(window);
