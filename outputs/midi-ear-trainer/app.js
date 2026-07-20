(function () {
  "use strict";

  const noteNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

  const intervalNames = [
    { semitones: 0, name: "同度", hint: "0 个半音" },
    { semitones: 1, name: "小二度", hint: "1 个半音" },
    { semitones: 2, name: "大二度", hint: "2 个半音" },
    { semitones: 3, name: "小三度", hint: "3 个半音" },
    { semitones: 4, name: "大三度", hint: "4 个半音" },
    { semitones: 5, name: "纯四度", hint: "5 个半音" },
    { semitones: 6, name: "三全音", hint: "6 个半音" },
    { semitones: 7, name: "纯五度", hint: "7 个半音" },
    { semitones: 8, name: "小六度", hint: "8 个半音" },
    { semitones: 9, name: "大六度", hint: "9 个半音" },
    { semitones: 10, name: "小七度", hint: "10 个半音" },
    { semitones: 11, name: "大七度", hint: "11 个半音" },
    { semitones: 12, name: "八度", hint: "12 个半音" },
  ];

  const timbres = {
    piano: {
      label: "原声钢琴",
      category: "instrument",
      midiProgram: 0,
      peak: 0.72,
      envelope: { attack: 0.006, decay: 0.2, sustain: 0.28, release: 0.38 },
      filter: { type: "lowpass", frequency: 4100, q: 0.7 },
      voices: [
        { type: "triangle", level: 0.56 },
        { type: "sine", level: 0.28, ratio: 2 },
        { type: "sine", level: 0.1, ratio: 3.01 },
        { type: "sine", level: 0.06, ratio: 4.02 },
      ],
      noise: { level: 0.035, duration: 0.035, filter: { type: "highpass", frequency: 1800, q: 0.9 } },
    },
    epiano: {
      label: "电钢琴",
      category: "instrument",
      midiProgram: 4,
      peak: 0.7,
      envelope: { attack: 0.01, decay: 0.26, sustain: 0.42, release: 0.46 },
      filter: { type: "lowpass", frequency: 3300, q: 1 },
      voices: [
        { type: "sine", level: 0.58 },
        { type: "triangle", level: 0.26, ratio: 2 },
        { type: "sine", level: 0.16, ratio: 5.01 },
      ],
      vibrato: { frequency: 5.2, depth: 5, delay: 0.04 },
    },
    nylon: {
      label: "尼龙吉他",
      category: "instrument",
      midiProgram: 24,
      peak: 0.68,
      envelope: { attack: 0.004, decay: 0.16, sustain: 0.18, release: 0.28 },
      filter: { type: "lowpass", frequency: 2400, q: 1.15 },
      voices: [
        { type: "triangle", level: 0.62 },
        { type: "sine", level: 0.24, ratio: 2.01 },
        { type: "sine", level: 0.14, ratio: 3.02 },
      ],
      noise: { level: 0.05, duration: 0.045, filter: { type: "bandpass", frequency: 1300, q: 1.6 } },
    },
    bass: {
      label: "指弹贝斯",
      category: "instrument",
      midiProgram: 33,
      peak: 0.82,
      envelope: { attack: 0.008, decay: 0.18, sustain: 0.48, release: 0.32 },
      filter: { type: "lowpass", frequency: 1200, q: 0.85 },
      voices: [
        { type: "triangle", level: 0.58 },
        { type: "sine", level: 0.3 },
        { type: "square", level: 0.12, ratio: 0.5 },
      ],
      noise: { level: 0.025, duration: 0.03, filter: { type: "lowpass", frequency: 900, q: 1.2 } },
    },
    strings: {
      label: "弦乐合奏",
      category: "instrument",
      midiProgram: 48,
      peak: 0.58,
      envelope: { attack: 0.13, decay: 0.22, sustain: 0.72, release: 0.72 },
      filter: { type: "lowpass", frequency: 2600, q: 0.65 },
      voices: [
        { type: "sawtooth", level: 0.28, detune: -9 },
        { type: "sawtooth", level: 0.28, detune: 8 },
        { type: "triangle", level: 0.3 },
        { type: "sine", level: 0.14, ratio: 2 },
      ],
      vibrato: { frequency: 5.7, depth: 12, delay: 0.12 },
    },
    flute: {
      label: "长笛",
      category: "instrument",
      midiProgram: 73,
      peak: 0.6,
      envelope: { attack: 0.045, decay: 0.08, sustain: 0.78, release: 0.34 },
      filter: { type: "lowpass", frequency: 3900, q: 0.45 },
      voices: [
        { type: "sine", level: 0.78 },
        { type: "triangle", level: 0.14, ratio: 2 },
        { type: "sine", level: 0.08, ratio: 3 },
      ],
      noise: { level: 0.018, duration: 0.12, filter: { type: "highpass", frequency: 2600, q: 0.7 } },
      vibrato: { frequency: 5.1, depth: 9, delay: 0.16 },
    },
    marimba: {
      label: "木琴",
      category: "instrument",
      midiProgram: 12,
      peak: 0.7,
      envelope: { attack: 0.004, decay: 0.24, sustain: 0.1, release: 0.5 },
      filter: { type: "lowpass", frequency: 3000, q: 0.95 },
      voices: [
        { type: "sine", level: 0.5 },
        { type: "sine", level: 0.28, ratio: 2.76 },
        { type: "triangle", level: 0.22, ratio: 4.01 },
      ],
    },
    pure: {
      label: "纯净正弦",
      category: "synth",
      midiProgram: 80,
      peak: 0.72,
      envelope: { attack: 0.018, decay: 0.1, sustain: 0.74, release: 0.26 },
      voices: [{ type: "sine", level: 1 }],
    },
    pluck: {
      label: "合成拨弦",
      category: "synth",
      midiProgram: 24,
      peak: 0.7,
      envelope: { attack: 0.006, decay: 0.2, sustain: 0.18, release: 0.2 },
      filter: { type: "lowpass", frequency: 2600, q: 1.4 },
      voices: [
        { type: "sawtooth", level: 0.46 },
        { type: "triangle", level: 0.54, detune: -7 },
      ],
    },
    pad: {
      label: "暖垫底",
      category: "synth",
      midiProgram: 88,
      peak: 0.55,
      envelope: { attack: 0.18, decay: 0.16, sustain: 0.78, release: 0.7 },
      filter: { type: "lowpass", frequency: 1800, q: 0.6 },
      voices: [
        { type: "sine", level: 0.5, detune: -6 },
        { type: "triangle", level: 0.5, detune: 6 },
      ],
    },
    lead: {
      label: "明亮主音",
      category: "synth",
      midiProgram: 81,
      peak: 0.62,
      envelope: { attack: 0.01, decay: 0.08, sustain: 0.68, release: 0.18 },
      filter: { type: "lowpass", frequency: 5200, q: 0.9 },
      voices: [
        { type: "square", level: 0.38 },
        { type: "sawtooth", level: 0.48, detune: 4 },
        { type: "sawtooth", level: 0.14, detune: -9 },
      ],
    },
    bell: {
      label: "钟琴",
      category: "instrument",
      midiProgram: 14,
      peak: 0.64,
      envelope: { attack: 0.004, decay: 0.34, sustain: 0.08, release: 0.85 },
      voices: [
        { type: "sine", level: 0.6 },
        { type: "sine", level: 0.24, ratio: 2.01 },
        { type: "sine", level: 0.16, ratio: 3.02 },
      ],
    },
  };

  const contourLabels = [
    { value: "ascending", label: "整体上行", hint: "越听越高" },
    { value: "descending", label: "整体下行", hint: "越听越低" },
    { value: "flat", label: "平行/同音", hint: "高度基本不变" },
    { value: "arch", label: "先上后下", hint: "像拱形" },
    { value: "valley", label: "先下后上", hint: "像谷底" },
    { value: "zigzag", label: "上下交替", hint: "方向来回变化" },
  ];

  const elements = {
    modeButtons: Array.from(document.querySelectorAll("[data-mode]")),
    timbreSelect: document.querySelector("#timbreSelect"),
    randomTimbre: document.querySelector("#randomTimbre"),
    timbreScopeSelect: document.querySelector("#timbreScopeSelect"),
    previewTimbre: document.querySelector("#previewTimbre"),
    playbackSelect: document.querySelector("#playbackSelect"),
    volumeRange: document.querySelector("#volumeRange"),
    volumeValue: document.querySelector("#volumeValue"),
    difficultySelect: document.querySelector("#difficultySelect"),
    rootRange: document.querySelector("#rootRange"),
    rootValue: document.querySelector("#rootValue"),
    lengthRange: document.querySelector("#lengthRange"),
    lengthValue: document.querySelector("#lengthValue"),
    tempoRange: document.querySelector("#tempoRange"),
    tempoValue: document.querySelector("#tempoValue"),
    dailyGoalSelect: document.querySelector("#dailyGoalSelect"),
    goalStatus: document.querySelector("#goalStatus"),
    goalBar: document.querySelector("#goalBar"),
    resetStats: document.querySelector("#resetStats"),
    accuracyValue: document.querySelector("#accuracyValue"),
    totalValue: document.querySelector("#totalValue"),
    streakValue: document.querySelector("#streakValue"),
    bestStreakValue: document.querySelector("#bestStreakValue"),
    todayValue: document.querySelector("#todayValue"),
    installPanel: document.querySelector("#installPanel"),
    installText: document.querySelector("#installText"),
    installApp: document.querySelector("#installApp"),
    dismissInstall: document.querySelector("#dismissInstall"),
    modeBadge: document.querySelector("#modeBadge"),
    currentTimbre: document.querySelector("#currentTimbre"),
    questionTitle: document.querySelector("#question-title"),
    questionText: document.querySelector("#questionText"),
    newQuestion: document.querySelector("#newQuestion"),
    playQuestion: document.querySelector("#playQuestion"),
    audioStatus: document.querySelector("#audioStatus"),
    revealAnswer: document.querySelector("#revealAnswer"),
    downloadMidi: document.querySelector("#downloadMidi"),
    answerGrid: document.querySelector("#answerGrid"),
    feedback: document.querySelector("#feedback"),
    feedbackTitle: document.querySelector("#feedbackTitle"),
    feedbackText: document.querySelector("#feedbackText"),
    historyList: document.querySelector("#historyList"),
    mistakeCount: document.querySelector("#mistakeCount"),
    mistakeSummary: document.querySelector("#mistakeSummary"),
    replayMistake: document.querySelector("#replayMistake"),
    retryMistake: document.querySelector("#retryMistake"),
    clearMistakes: document.querySelector("#clearMistakes"),
    mistakeList: document.querySelector("#mistakeList"),
  };

  const state = {
    mode: "contour",
    current: null,
    answered: false,
    audioContext: null,
    masterGain: null,
    limiter: null,
    audioNeedsRecovery: false,
    installPrompt: null,
    stats: loadStats(),
  };

  function loadStats() {
    try {
      const saved = JSON.parse(localStorage.getItem("midi-ear-trainer-stats") || "{}");
      const today = todayKey();
      const dailyDate = saved.dailyDate === today ? today : today;
      return {
        total: Number(saved.total) || 0,
        correct: Number(saved.correct) || 0,
        streak: Number(saved.streak) || 0,
        bestStreak: Number(saved.bestStreak) || 0,
        dailyGoal: Number(saved.dailyGoal) || 20,
        dailyDate,
        dailyTotal: saved.dailyDate === today ? Number(saved.dailyTotal) || 0 : 0,
        dailyCorrect: saved.dailyDate === today ? Number(saved.dailyCorrect) || 0 : 0,
        history: Array.isArray(saved.history) ? saved.history.slice(0, 12) : [],
        mistakes: Array.isArray(saved.mistakes) ? saved.mistakes.slice(0, 10) : [],
      };
    } catch {
      return {
        total: 0,
        correct: 0,
        streak: 0,
        bestStreak: 0,
        dailyGoal: 20,
        dailyDate: todayKey(),
        dailyTotal: 0,
        dailyCorrect: 0,
        history: [],
        mistakes: [],
      };
    }
  }

  function saveStats() {
    localStorage.setItem("midi-ear-trainer-stats", JSON.stringify(state.stats));
  }

  function todayKey() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
  }

  function refreshDailyStats() {
    const today = todayKey();
    if (state.stats.dailyDate !== today) {
      state.stats.dailyDate = today;
      state.stats.dailyTotal = 0;
      state.stats.dailyCorrect = 0;
      saveStats();
    }
  }

  function cloneQuestion(question) {
    return JSON.parse(JSON.stringify(question));
  }

  function noteName(midi) {
    const octave = Math.floor(midi / 12) - 1;
    return `${noteNames[midi % 12]}${octave}`;
  }

  function midiToFrequency(midi) {
    return 440 * 2 ** ((midi - 69) / 12);
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function sample(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function getSettings() {
    return {
      timbre: elements.timbreSelect.value,
      randomTimbre: elements.randomTimbre.checked,
      timbreScope: elements.timbreScopeSelect.value,
      playback: elements.playbackSelect.value,
      volume: Number(elements.volumeRange.value) / 100,
      difficulty: elements.difficultySelect.value,
      root: Number(elements.rootRange.value),
      length: Number(elements.lengthRange.value),
      tempo: Number(elements.tempoRange.value),
    };
  }

  function availableIntervals(difficulty) {
    if (difficulty === "easy") return intervalNames.filter((item) => item.semitones <= 4);
    if (difficulty === "medium") return intervalNames.filter((item) => item.semitones <= 7);
    return intervalNames;
  }

  function availableContourKinds(difficulty) {
    if (difficulty === "easy") return ["ascending", "descending", "flat"];
    if (difficulty === "medium") return ["ascending", "descending", "arch", "valley", "flat"];
    return ["ascending", "descending", "arch", "valley", "zigzag", "flat"];
  }

  function getQuestionTimbre(settings) {
    if (!settings.randomTimbre) return settings.timbre;
    const pool = Object.keys(timbres).filter((key) => settings.timbreScope === "all" || timbres[key].category === settings.timbreScope);
    return sample(pool.length > 0 ? pool : Object.keys(timbres));
  }

  function createContourQuestion(settings) {
    const kind = sample(availableContourKinds(settings.difficulty));
    const length = settings.length;
    const stepPool =
      settings.difficulty === "easy" ? [1, 2, 3] : settings.difficulty === "medium" ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 7, 9];
    let current = settings.root + randomInt(-5, 5);
    const notes = [current];

    for (let index = 1; index < length; index += 1) {
      const step = sample(stepPool);
      let direction = 0;
      const midpoint = Math.ceil((length - 1) / 2);

      if (kind === "ascending") direction = 1;
      if (kind === "descending") direction = -1;
      if (kind === "arch") direction = index <= midpoint ? 1 : -1;
      if (kind === "valley") direction = index <= midpoint ? -1 : 1;
      if (kind === "zigzag") direction = index % 2 === 1 ? 1 : -1;
      if (kind === "flat") direction = 0;

      current += direction * step;
      notes.push(current);
    }

    const bounded = fitToRange(notes, 43, 84);
    const answer = contourLabels.find((item) => item.value === kind);
    const noteEvents = bounded.map((midi, index) => ({
      midi,
      startBeat: index,
      durationBeats: 0.78,
    }));

    return {
      mode: "contour",
      title: "这段音高走向是？",
      text: "听这组音的整体变化，然后选择最接近的走向。",
      correct: answer.label,
      explanation: `本题答案是「${answer.label}」。音符大致为：${bounded.map(noteName).join(" → ")}。`,
      notes: noteEvents,
      options: contourLabels
        .filter((item) => availableContourKinds(settings.difficulty).includes(item.value))
        .map((item) => ({ label: item.label, hint: item.hint })),
    };
  }

  function createIntervalQuestion(settings) {
    const intervals = availableIntervals(settings.difficulty);
    const interval = sample(intervals.filter((item) => item.semitones > 0 || settings.difficulty !== "easy"));
    const direction = Math.random() > 0.5 ? 1 : -1;
    const first = settings.root + randomInt(-6, 6);
    const second = first + direction * interval.semitones;
    const [a, b] = fitToRange([first, second], 45, 84);
    const melodic = settings.playback !== "harmonic";
    const notes = melodic
      ? [
          { midi: a, startBeat: 0, durationBeats: 0.9 },
          { midi: b, startBeat: 1.15, durationBeats: 0.9 },
        ]
      : [
          { midi: a, startBeat: 0, durationBeats: 1.75 },
          { midi: b, startBeat: 0, durationBeats: 1.75 },
        ];
    const directionText = b >= a ? "上行" : "下行";

    return {
      mode: "interval",
      title: "两个音之间是什么音程？",
      text: melodic ? "听两个依次播放的音，判断它们相隔的音程。" : "听两个同时发声的音，判断它们相隔的音程。",
      correct: interval.name,
      explanation: `${noteName(a)} 到 ${noteName(b)} 是${directionText}${interval.name}，相隔 ${Math.abs(b - a)} 个半音。`,
      notes,
      options: intervals.map((item) => ({ label: item.name, hint: item.hint })),
    };
  }

  function createCompareQuestion(settings) {
    const pool =
      settings.difficulty === "easy"
        ? [-5, -4, -3, 0, 3, 4, 5]
        : settings.difficulty === "medium"
          ? [-7, -5, -3, -2, -1, 0, 1, 2, 3, 5, 7]
          : [-12, -11, -9, -7, -5, -3, -2, -1, 0, 1, 2, 3, 5, 7, 9, 11, 12];
    const delta = sample(pool);
    const first = settings.root + randomInt(-7, 7);
    const second = first + delta;
    const [a, b] = fitToRange([first, second], 43, 84);
    const actualDelta = b - a;
    const correct = actualDelta === 0 ? "相同" : actualDelta > 0 ? "更高" : "更低";

    return {
      mode: "compare",
      title: "第二个音比第一个音？",
      text: "先听 A，再听 B，判断 B 的音高相对 A 是更高、更低，还是相同。",
      correct,
      explanation: `A 是 ${noteName(a)}，B 是 ${noteName(b)}，相差 ${Math.abs(actualDelta)} 个半音，所以答案是「${correct}」。`,
      notes: [
        { midi: a, startBeat: 0, durationBeats: 0.82 },
        { midi: b, startBeat: 1.15, durationBeats: 0.82 },
      ],
      options: [
        { label: "更高", hint: "B 比 A 高" },
        { label: "更低", hint: "B 比 A 低" },
        { label: "相同", hint: "B 与 A 同音" },
      ],
    };
  }

  function fitToRange(notes, min, max) {
    const low = Math.min(...notes);
    const high = Math.max(...notes);
    let offset = 0;

    if (low < min) offset = min - low;
    if (high + offset > max) offset = max - high;

    return notes.map((note) => clamp(note + offset, min, max));
  }

  function createQuestion() {
    const settings = getSettings();
    const timbre = getQuestionTimbre(settings);
    const question =
      state.mode === "interval"
        ? createIntervalQuestion(settings)
        : state.mode === "compare"
          ? createCompareQuestion(settings)
          : createContourQuestion(settings);

    state.current = {
      ...question,
      timbre,
      tempo: settings.tempo,
      volume: settings.volume,
    };
    state.answered = false;
    renderQuestion();
  }

  function renderQuestion() {
    if (!state.current) return;

    const modeLabels = {
      contour: "走向训练",
      interval: "音程训练",
      compare: "高低判断",
    };

    elements.modeBadge.textContent = modeLabels[state.current.mode];
    elements.currentTimbre.textContent = timbres[state.current.timbre].label;
    elements.questionTitle.textContent = state.current.title;
    elements.questionText.textContent = state.current.text;
    elements.answerGrid.innerHTML = "";
    elements.feedback.hidden = true;

    state.current.options.forEach((option) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "answer-button";
      button.dataset.answer = option.label;
      button.innerHTML = `${option.label}<small>${option.hint}</small>`;
      button.addEventListener("click", () => submitAnswer(option.label));
      elements.answerGrid.append(button);
    });
  }

  function renderStats() {
    refreshDailyStats();
    const accuracy = state.stats.total === 0 ? 0 : Math.round((state.stats.correct / state.stats.total) * 100);
    const dailyGoal = state.stats.dailyGoal || 20;
    const dailyProgress = Math.min(100, Math.round((state.stats.dailyTotal / dailyGoal) * 100));
    elements.accuracyValue.textContent = `${accuracy}%`;
    elements.totalValue.textContent = String(state.stats.total);
    elements.streakValue.textContent = String(state.stats.streak);
    elements.bestStreakValue.textContent = String(state.stats.bestStreak);
    elements.todayValue.textContent = `${state.stats.dailyTotal}/${dailyGoal}`;
    elements.goalStatus.textContent =
      state.stats.dailyTotal >= dailyGoal
        ? `今天 ${state.stats.dailyTotal}/${dailyGoal} 题，目标完成`
        : `今天 ${state.stats.dailyTotal}/${dailyGoal} 题`;
    elements.goalBar.style.width = `${dailyProgress}%`;

    elements.historyList.innerHTML = "";
    if (state.stats.history.length === 0) {
      const empty = document.createElement("li");
      empty.innerHTML = `<span class="result-dot"></span><span>还没有记录，先来一题。</span><span class="muted">0/0</span>`;
      elements.historyList.append(empty);
      renderMistakes();
      return;
    }

    state.stats.history.forEach((item) => {
      const row = document.createElement("li");
      const replayButton = item.question ? `<button type="button" data-history-id="${item.id}">复听</button>` : `<span class="muted">${item.correct ? "正确" : item.expected}</span>`;
      row.innerHTML = `
        <span class="result-dot ${item.correct ? "ok" : "miss"}"></span>
        <span>${item.mode} · 你的答案：${item.answer}</span>
        ${replayButton}
      `;
      elements.historyList.append(row);
    });

    renderMistakes();
  }

  function renderMistakes() {
    elements.mistakeCount.textContent = `${state.stats.mistakes.length} 题`;
    elements.replayMistake.disabled = state.stats.mistakes.length === 0;
    elements.retryMistake.disabled = state.stats.mistakes.length === 0;
    elements.clearMistakes.disabled = state.stats.mistakes.length === 0;
    elements.mistakeList.innerHTML = "";

    if (state.stats.mistakes.length === 0) {
      elements.mistakeSummary.textContent = "答错的题会自动放进这里，方便你回头专门磨耳朵。";
      const empty = document.createElement("li");
      empty.innerHTML = `<span class="result-dot"></span><span>当前没有错题。</span><span class="muted">很好</span>`;
      elements.mistakeList.append(empty);
      return;
    }

    elements.mistakeSummary.textContent = "先复听，再用同一道题重新测一次，能更快找到自己不稳定的音高关系。";
    state.stats.mistakes.forEach((item) => {
      const row = document.createElement("li");
      row.innerHTML = `
        <span class="result-dot miss"></span>
        <span>${item.modeLabel} · 答案：${item.correct}</span>
        <button type="button" data-mistake-id="${item.id}">复听</button>
      `;
      elements.mistakeList.append(row);
    });
  }

  function submitAnswer(answer) {
    if (!state.current || state.answered) return;

    const isCorrect = answer === state.current.correct;
    const questionSnapshot = cloneQuestion(state.current);
    const itemId = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    state.answered = true;
    refreshDailyStats();
    state.stats.total += 1;
    state.stats.correct += isCorrect ? 1 : 0;
    state.stats.dailyTotal += 1;
    state.stats.dailyCorrect += isCorrect ? 1 : 0;
    state.stats.streak = isCorrect ? state.stats.streak + 1 : 0;
    state.stats.bestStreak = Math.max(state.stats.bestStreak, state.stats.streak);
    state.stats.history.unshift({
      id: itemId,
      correct: isCorrect,
      answer,
      expected: state.current.correct,
      mode: elements.modeBadge.textContent,
      question: questionSnapshot,
    });
    state.stats.history = state.stats.history.slice(0, 12);

    if (state.current.sourceMistakeId && isCorrect) {
      state.stats.mistakes = state.stats.mistakes.filter((mistake) => mistake.id !== state.current.sourceMistakeId);
    }

    if (!isCorrect && !state.current.sourceMistakeId) {
      state.stats.mistakes.unshift({
        id: itemId,
        modeLabel: elements.modeBadge.textContent,
        correct: state.current.correct,
        question: questionSnapshot,
      });
      state.stats.mistakes = state.stats.mistakes.slice(0, 10);
    }

    saveStats();

    markAnswerButtons(answer);
    showFeedback(isCorrect, state.current.explanation);
    renderStats();
  }

  function markAnswerButtons(selectedAnswer) {
    Array.from(elements.answerGrid.children).forEach((button) => {
      const value = button.dataset.answer;
      button.disabled = true;
      if (value === state.current.correct) button.classList.add("is-correct");
      if (value === selectedAnswer && value !== state.current.correct) button.classList.add("is-wrong");
    });
  }

  function showFeedback(isCorrect, explanation) {
    elements.feedback.hidden = false;
    elements.feedbackTitle.textContent = isCorrect ? "答对了" : `答案是：${state.current.correct}`;
    elements.feedbackText.textContent = explanation;
  }

  function revealAnswer() {
    if (!state.current || state.answered) return;
    state.answered = true;
    markAnswerButtons("");
    elements.feedback.hidden = false;
    elements.feedbackTitle.textContent = `答案是：${state.current.correct}`;
    elements.feedbackText.textContent = state.current.explanation;
  }

  function setAudioStatus(message, status = "info") {
    elements.audioStatus.hidden = !message;
    elements.audioStatus.textContent = message;
    elements.audioStatus.dataset.state = status;
  }

  function configureMobileAudioSession() {
    try {
      if (window.navigator.audioSession && "type" in window.navigator.audioSession) {
        window.navigator.audioSession.type = "playback";
      }
    } catch {
      // Older Safari versions expose no configurable audio session.
    }
  }

  function createAudioGraph(AudioContext) {
    state.audioContext = new AudioContext();
    state.masterGain = state.audioContext.createGain();
    state.limiter = state.audioContext.createDynamicsCompressor();
    state.limiter.threshold.setValueAtTime(-10, state.audioContext.currentTime);
    state.limiter.knee.setValueAtTime(8, state.audioContext.currentTime);
    state.limiter.ratio.setValueAtTime(10, state.audioContext.currentTime);
    state.limiter.attack.setValueAtTime(0.003, state.audioContext.currentTime);
    state.limiter.release.setValueAtTime(0.12, state.audioContext.currentTime);
    state.masterGain.connect(state.limiter);
    state.limiter.connect(state.audioContext.destination);
  }

  function playUnlockPulse(context) {
    const buffer = context.createBuffer(1, 1, context.sampleRate);
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    gain.gain.setValueAtTime(0.000001, context.currentTime);
    source.connect(gain);
    gain.connect(context.destination);
    source.start(context.currentTime);
    source.stop(context.currentTime + 0.01);
  }

  async function ensureAudioContext() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) {
      setAudioStatus("这个浏览器不支持网页声音，请改用 Safari 或 Chrome。", "error");
      return null;
    }

    configureMobileAudioSession();

    try {
      if (!state.audioContext || state.audioContext.state === "closed") {
        createAudioGraph(AudioContext);
      }

      const context = state.audioContext;
      playUnlockPulse(context);

      if (state.audioNeedsRecovery && context.state === "running") {
        await context.suspend();
      }

      if (context.state !== "running") {
        await context.resume();
      }

      state.audioNeedsRecovery = false;
      if (context.state !== "running") {
        setAudioStatus("声音仍被手机暂停，请再点一次播放，并检查媒体音量。", "error");
        return null;
      }

      setAudioStatus("声音已开启", "ready");
      return context;
    } catch (error) {
      console.warn("Audio could not be started", error);
      setAudioStatus("声音启动失败。请调高媒体音量、关闭静音模式后再点播放。", "error");
      return null;
    }
  }

  async function playCurrentQuestion() {
    if (!state.current) createQuestion();
    await playQuestionAudio(state.current);
  }

  async function playSelectedTimbrePreview() {
    const context = await ensureAudioContext();
    if (!context) return;
    const settings = getSettings();
    const notes = [settings.root, settings.root + 4, settings.root + 7, settings.root + 12];
    const start = context.currentTime + 0.08;
    state.masterGain.gain.setTargetAtTime(settings.volume * 0.9, context.currentTime, 0.01);

    notes.forEach((midi, index) => {
      playNote(midi, start + index * 0.28, 0.34, settings.timbre);
    });
  }

  async function playQuestionAudio(question) {
    if (!question) return;
    const context = await ensureAudioContext();
    if (!context) return;
    const start = context.currentTime + 0.08;
    const beat = 60 / question.tempo;
    const volume = Number(elements.volumeRange.value) / 100;
    state.masterGain.gain.setTargetAtTime(volume, context.currentTime, 0.01);

    question.notes.forEach((note) => {
      playNote(note.midi, start + note.startBeat * beat, note.durationBeats * beat, question.timbre);
    });
  }

  function playNote(midi, startTime, duration, timbreKey) {
    const context = state.audioContext;
    const patch = timbres[timbreKey] || timbres.piano;
    const env = patch.envelope;
    const noteGain = context.createGain();
    const peak = patch.peak || 0.68;
    const attackEnd = startTime + env.attack;
    const decayEnd = attackEnd + env.decay;
    const releaseStart = startTime + duration;
    const releaseEnd = releaseStart + env.release;

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peak, attackEnd);
    noteGain.gain.linearRampToValueAtTime(env.sustain * peak, decayEnd);
    noteGain.gain.setValueAtTime(env.sustain * peak, releaseStart);
    noteGain.gain.linearRampToValueAtTime(0.0001, releaseEnd);
    noteGain.connect(state.masterGain);

    let destination = noteGain;
    if (patch.filter) {
      const filter = context.createBiquadFilter();
      filter.type = patch.filter.type;
      filter.frequency.setValueAtTime(patch.filter.frequency, startTime);
      filter.Q.setValueAtTime(patch.filter.q, startTime);
      filter.connect(noteGain);
      destination = filter;
    }

    let vibratoOscillator = null;
    let vibratoGain = null;
    if (patch.vibrato) {
      vibratoOscillator = context.createOscillator();
      vibratoGain = context.createGain();
      vibratoOscillator.frequency.setValueAtTime(patch.vibrato.frequency, startTime);
      vibratoGain.gain.setValueAtTime(0, startTime);
      vibratoGain.gain.linearRampToValueAtTime(patch.vibrato.depth, startTime + patch.vibrato.delay);
      vibratoOscillator.connect(vibratoGain);
      vibratoOscillator.start(startTime);
      vibratoOscillator.stop(releaseEnd + 0.05);
    }

    patch.voices.forEach((voice) => {
      const oscillator = context.createOscillator();
      const voiceGain = context.createGain();
      const ratio = voice.ratio || 1;
      oscillator.type = voice.type;
      oscillator.frequency.setValueAtTime(midiToFrequency(midi) * ratio, startTime);
      oscillator.detune.setValueAtTime(voice.detune || 0, startTime);
      if (vibratoGain) vibratoGain.connect(oscillator.detune);
      voiceGain.gain.setValueAtTime(voice.level, startTime);
      oscillator.connect(voiceGain);
      voiceGain.connect(destination);
      oscillator.start(startTime);
      oscillator.stop(releaseEnd + 0.05);
    });

    if (patch.noise) {
      playNoiseBurst(startTime, Math.min(duration, patch.noise.duration), patch.noise, destination);
    }
  }

  function playNoiseBurst(startTime, duration, noise, destination) {
    const context = state.audioContext;
    const sampleRate = context.sampleRate;
    const bufferLength = Math.max(1, Math.floor(duration * sampleRate));
    const buffer = context.createBuffer(1, bufferLength, sampleRate);
    const data = buffer.getChannelData(0);

    for (let index = 0; index < bufferLength; index += 1) {
      const fade = 1 - index / bufferLength;
      data[index] = (Math.random() * 2 - 1) * fade;
    }

    const source = context.createBufferSource();
    const gain = context.createGain();
    let target = gain;
    source.buffer = buffer;
    gain.gain.setValueAtTime(noise.level, startTime);
    gain.gain.linearRampToValueAtTime(0.0001, startTime + duration);

    if (noise.filter) {
      const filter = context.createBiquadFilter();
      filter.type = noise.filter.type;
      filter.frequency.setValueAtTime(noise.filter.frequency, startTime);
      filter.Q.setValueAtTime(noise.filter.q, startTime);
      gain.connect(filter);
      target = filter;
    }

    source.connect(gain);
    target.connect(destination);
    source.start(startTime);
    source.stop(startTime + duration + 0.02);
  }

  function updateControlLabels() {
    elements.volumeValue.textContent = `${elements.volumeRange.value}%`;
    elements.rootValue.textContent = noteName(Number(elements.rootRange.value));
    elements.lengthValue.textContent = elements.lengthRange.value;
    elements.tempoValue.textContent = `${elements.tempoRange.value} BPM`;
  }

  function isStandaloneApp() {
    return window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  }

  function isIosSafari() {
    const ua = window.navigator.userAgent;
    const isIos = /iphone|ipad|ipod/i.test(ua);
    const isSafari = /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua);
    return isIos && isSafari;
  }

  function renderInstallPanel() {
    if (isStandaloneApp()) {
      elements.installPanel.hidden = true;
      return;
    }

    const dismissed = localStorage.getItem("midi-ear-trainer-install-dismissed") === "1";
    if (dismissed && !state.installPrompt) {
      elements.installPanel.hidden = true;
      return;
    }

    elements.installPanel.hidden = false;

    if (location.protocol === "file:") {
      elements.installText.textContent = "当前是本地文件模式。要装到手机主屏幕，请先把这个文件夹发布成 HTTPS 网站，再用手机浏览器打开。";
      elements.installApp.hidden = true;
      return;
    }

    if (state.installPrompt) {
      elements.installText.textContent = "当前浏览器支持直接安装。安装后可以从手机主屏幕打开训练器。";
      elements.installApp.hidden = false;
      elements.installApp.textContent = "安装到手机";
      return;
    }

    if (isIosSafari()) {
      elements.installText.textContent = "iPhone/iPad：点 Safari 的分享按钮，然后选择“添加到主屏幕”。";
      elements.installApp.hidden = true;
      return;
    }

    elements.installText.textContent = "手机浏览器菜单里选择“安装应用”或“添加到主屏幕”。离线缓存需要通过 HTTPS 地址打开。";
    elements.installApp.hidden = true;
  }

  function setMode(mode) {
    state.mode = mode;
    elements.modeButtons.forEach((button) => {
      button.classList.toggle("is-active", button.dataset.mode === mode);
    });
    elements.lengthRange.disabled = mode !== "contour";
    elements.playbackSelect.disabled = mode !== "interval";
    createQuestion();
  }

  function loadMistakeAsQuestion(mistake) {
    if (!mistake) return;
    state.current = {
      ...cloneQuestion(mistake.question),
      volume: Number(elements.volumeRange.value) / 100,
      sourceMistakeId: mistake.id,
    };
    state.answered = false;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function downloadMidi() {
    if (!state.current) return;
    const bytes = buildMidiFile(state.current);
    const blob = new Blob([bytes], { type: "audio/midi" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    const date = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
    anchor.href = url;
    anchor.download = `ear-trainer-${state.current.mode}-${date}.mid`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  function buildMidiFile(question) {
    const ppq = 480;
    const tempo = Math.round(60000000 / question.tempo);
    const events = [
      { tick: 0, order: 0, bytes: [0xff, 0x51, 0x03, (tempo >> 16) & 255, (tempo >> 8) & 255, tempo & 255] },
      { tick: 0, order: 1, bytes: [0xc0, timbres[question.timbre].midiProgram] },
    ];

    question.notes.forEach((note) => {
      const startTick = Math.round(note.startBeat * ppq);
      const endTick = Math.round((note.startBeat + note.durationBeats) * ppq);
      events.push({ tick: startTick, order: 3, bytes: [0x90, note.midi, 96] });
      events.push({ tick: endTick, order: 2, bytes: [0x80, note.midi, 0] });
    });

    events.sort((a, b) => a.tick - b.tick || a.order - b.order);

    let lastTick = 0;
    const track = [];
    events.forEach((event) => {
      track.push(...variableLength(event.tick - lastTick), ...event.bytes);
      lastTick = event.tick;
    });
    track.push(0x00, 0xff, 0x2f, 0x00);

    return new Uint8Array([
      ...ascii("MThd"),
      0x00,
      0x00,
      0x00,
      0x06,
      0x00,
      0x00,
      0x00,
      0x01,
      (ppq >> 8) & 255,
      ppq & 255,
      ...ascii("MTrk"),
      ...uint32(track.length),
      ...track,
    ]);
  }

  function ascii(text) {
    return Array.from(text).map((char) => char.charCodeAt(0));
  }

  function uint32(value) {
    return [(value >> 24) & 255, (value >> 16) & 255, (value >> 8) & 255, value & 255];
  }

  function variableLength(value) {
    let buffer = value & 0x7f;
    const bytes = [];

    while ((value >>= 7)) {
      buffer <<= 8;
      buffer |= (value & 0x7f) | 0x80;
    }

    while (true) {
      bytes.push(buffer & 0xff);
      if (buffer & 0x80) buffer >>= 8;
      else break;
    }

    return bytes;
  }

  elements.modeButtons.forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });

  [
    elements.timbreSelect,
    elements.randomTimbre,
    elements.timbreScopeSelect,
    elements.playbackSelect,
    elements.difficultySelect,
    elements.rootRange,
    elements.lengthRange,
    elements.tempoRange,
    elements.volumeRange,
  ].forEach((control) => {
    control.addEventListener("input", () => {
      updateControlLabels();
      elements.timbreScopeSelect.disabled = !elements.randomTimbre.checked;
      if (control !== elements.volumeRange) createQuestion();
      if (state.current) state.current.volume = Number(elements.volumeRange.value) / 100;
    });
  });

  elements.newQuestion.addEventListener("click", createQuestion);
  elements.playQuestion.addEventListener("click", playCurrentQuestion);
  elements.previewTimbre.addEventListener("click", playSelectedTimbrePreview);
  elements.revealAnswer.addEventListener("click", revealAnswer);
  elements.downloadMidi.addEventListener("click", downloadMidi);
  elements.installApp.addEventListener("click", async () => {
    if (!state.installPrompt) return;
    state.installPrompt.prompt();
    await state.installPrompt.userChoice;
    state.installPrompt = null;
    renderInstallPanel();
  });
  elements.dismissInstall.addEventListener("click", () => {
    localStorage.setItem("midi-ear-trainer-install-dismissed", "1");
    renderInstallPanel();
  });
  elements.dailyGoalSelect.addEventListener("input", () => {
    state.stats.dailyGoal = Number(elements.dailyGoalSelect.value);
    saveStats();
    renderStats();
  });
  elements.replayMistake.addEventListener("click", () => playQuestionAudio(state.stats.mistakes[0]?.question));
  elements.retryMistake.addEventListener("click", () => loadMistakeAsQuestion(state.stats.mistakes[0]));
  elements.clearMistakes.addEventListener("click", () => {
    state.stats.mistakes = [];
    saveStats();
    renderStats();
  });
  elements.historyList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-history-id]");
    if (!button) return;
    const item = state.stats.history.find((historyItem) => historyItem.id === button.dataset.historyId);
    playQuestionAudio(item?.question);
  });
  elements.mistakeList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-mistake-id]");
    if (!button) return;
    const item = state.stats.mistakes.find((mistake) => mistake.id === button.dataset.mistakeId);
    playQuestionAudio(item?.question);
  });
  elements.resetStats.addEventListener("click", () => {
    state.stats = {
      total: 0,
      correct: 0,
      streak: 0,
      bestStreak: 0,
      dailyGoal: Number(elements.dailyGoalSelect.value),
      dailyDate: todayKey(),
      dailyTotal: 0,
      dailyCorrect: 0,
      history: [],
      mistakes: [],
    };
    saveStats();
    renderStats();
  });

  elements.dailyGoalSelect.value = String(state.stats.dailyGoal || 20);
  elements.timbreScopeSelect.disabled = !elements.randomTimbre.checked;
  updateControlLabels();
  renderStats();
  setMode(state.mode);
  renderInstallPanel();

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    state.installPrompt = event;
    localStorage.removeItem("midi-ear-trainer-install-dismissed");
    renderInstallPanel();
  });

  window.addEventListener("appinstalled", () => {
    state.installPrompt = null;
    elements.installPanel.hidden = true;
  });

  document.addEventListener("visibilitychange", () => {
    if (!state.audioContext) return;
    if (document.hidden) {
      state.audioNeedsRecovery = true;
      return;
    }
    setAudioStatus("已回到训练器，点“播放题目”即可恢复声音。", "info");
  });

  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  }
})();
