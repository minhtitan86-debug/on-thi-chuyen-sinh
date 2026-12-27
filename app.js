// Logic luyện tập, thi thử bấm giờ và Sổ lỗi sai tự động (localStorage)
(() => {
  const STORAGE_KEY = "ptnk_bio_p1_progress_v1";
  const LETTERS = ["A", "B", "C", "D"];

  // State
  let progress = loadProgress();
  let session = null; // { mode, title, questions, index, answers, correctCount, timerId, secondsLeft }

  // DOM refs
  const screenHome = document.getElementById("screen-home");
  const screenQuiz = document.getElementById("screen-quiz");
  const screenResult = document.getElementById("screen-result");
  const btnHome = document.getElementById("btn-home");

  const statTotal = document.getElementById("stat-total");
  const statMastered = document.getElementById("stat-mastered");
  const statMistakes = document.getElementById("stat-mistakes");
  const mistakeInline = document.getElementById("mistake-count-inline");
  const topicGrid = document.getElementById("topic-grid");

  const quizModeBadge = document.getElementById("quiz-mode-badge");
  const quizProgressText = document.getElementById("quiz-progress-text");
  const quizTimer = document.getElementById("quiz-timer");
  const quizScoreLive = document.getElementById("quiz-score-live");
  const progressBarFill = document.getElementById("progress-bar-fill");
  const qTopicTag = document.getElementById("q-topic-tag");
  const qLevelTag = document.getElementById("q-level-tag");
  const qSourceTag = document.getElementById("q-source-tag");
  const qText = document.getElementById("q-text");
  const qVisual = document.getElementById("q-visual");
  const optionsList = document.getElementById("options-list");
  const explanationBox = document.getElementById("explanation-box");
  const expVerdict = document.getElementById("exp-verdict");
  const expBody = document.getElementById("exp-body");
  const expTip = document.getElementById("exp-tip");
  const btnNext = document.getElementById("btn-next");

  const resultGradeBadge = document.getElementById("result-grade-badge");
  const resScore10 = document.getElementById("res-score10");
  const resSummary = document.getElementById("res-summary");
  const btnRetryMistakes = document.getElementById("btn-retry-mistakes");
  const btnBackHome = document.getElementById("btn-back-home");
  const reviewList = document.getElementById("review-list");

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          mastered: Array.isArray(parsed.mastered) ? parsed.mastered : [],
          mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : []
        };
      }
    } catch (_) {}
    return { mastered: [], mistakes: [] };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {}
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function prepareQuestion(q) {
    // Xáo trộn vị trí 4 đáp án để chống học vẹt vị trí A/B/C/D
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.answer }));
    const mixed = shuffle(indexed);
    return {
      ...q,
      shuffledOptions: mixed.map((o) => o.text),
      shuffledAnswer: mixed.findIndex((o) => o.isCorrect)
    };
  }

  function showScreen(name) {
    screenHome.classList.toggle("hidden", name !== "home");
    screenQuiz.classList.toggle("hidden", name !== "quiz");
    screenResult.classList.toggle("hidden", name !== "result");
    btnHome.classList.toggle("hidden", name === "home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderHome() {
    if (session && session.timerId) clearInterval(session.timerId);
    session = null;

    statTotal.textContent = QUESTIONS.length;
    statMastered.textContent = progress.mastered.length;
    statMistakes.textContent = progress.mistakes.length;
    mistakeInline.textContent = progress.mistakes.length;

    topicGrid.innerHTML = "";
    TOPICS.forEach((t) => {
      const qs = QUESTIONS.filter((q) => q.topic === t.id);
      const done = qs.filter((q) => progress.mastered.includes(q.id)).length;
      const pct = qs.length ? Math.round((done / qs.length) * 100) : 0;

      const card = document.createElement("div");
      card.className = "topic-card";
      card.innerHTML = `
        <div class="topic-top">
          <span class="topic-num">${t.num}</span>
          <span class="topic-count">${done}/${qs.length} vững (${pct}%)</span>
        </div>
        <h4>${t.title}</h4>
        <p>${t.desc}</p>
        <div class="topic-mini-bar"><div class="topic-mini-fill" style="width:${pct}%"></div></div>
      `;
      card.addEventListener("click", () => startQuiz("topic", t.id, `${t.num}: ${t.title}`));
      topicGrid.appendChild(card);
    });

    showScreen("home");
  }

  function startQuiz(mode, topicId = null, customTitle = "") {
    let pool = [];
    let title = "";
    let timedSeconds = 0;

    if (mode === "exam") {
      pool = shuffle(QUESTIONS).slice(0, 15);
      title = "Thi thử bấm giờ (15 câu)";
      timedSeconds = 15 * 60;
    } else if (mode === "all") {
      pool = shuffle(QUESTIONS);
      title = `Luyện trọn bộ ${pool.length} câu`;
    } else if (mode === "hard") {
      pool = shuffle(QUESTIONS.filter((q) => q.level === "Vận dụng PTNK"));
      title = `20 câu Vận dụng PTNK (Đồ thị & Bẫy)`;
    } else if (mode === "mistakes") {
      pool = QUESTIONS.filter((q) => progress.mistakes.includes(q.id));
      if (pool.length === 0) {
        alert("Tuyệt vời! Sổ lỗi sai hiện đang trống. Hãy thử làm 1 bài thi thử hoặc chọn chuyên đề nhé!");
        return;
      }
      pool = shuffle(pool);
      title = `Ôn Sổ lỗi sai (${pool.length} câu)`;
    } else if (mode === "topic") {
      pool = shuffle(QUESTIONS.filter((q) => q.topic === topicId));
      title = customTitle;
    }

    session = {
      mode,
      title,
      questions: pool.map(prepareQuestion),
      index: 0,
      answers: [],
      correctCount: 0,
      timerId: null,
      secondsLeft: timedSeconds
    };

    quizModeBadge.textContent = title;
    if (timedSeconds > 0) {
      quizTimer.classList.remove("hidden");
      updateTimerUI();
      session.timerId = setInterval(() => {
        session.secondsLeft--;
        updateTimerUI();
        if (session.secondsLeft <= 0) {
          clearInterval(session.timerId);
          finishQuiz(true);
        }
      }, 1000);
    } else {
      quizTimer.classList.add("hidden");
    }

    showScreen("quiz");
    renderQuestion();
  }

  function updateTimerUI() {
    const m = Math.floor(Math.max(0, session.secondsLeft) / 60);
    const s = Math.max(0, session.secondsLeft) % 60;
    quizTimer.textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderQuestion() {
    const q = session.questions[session.index];
    const total = session.questions.length;
    quizProgressText.textContent = `Câu ${session.index + 1} / ${total}`;
    quizScoreLive.textContent = `Đúng: ${session.correctCount}`;
    progressBarFill.style.width = `${Math.round((session.index / total) * 100)}%`;

    const topicObj = TOPICS.find((t) => t.id === q.topic);
    qTopicTag.textContent = topicObj ? `${topicObj.num} — ${topicObj.title}` : q.topic;
    qLevelTag.textContent = q.level || "Cơ bản";
    qLevelTag.className = "tag " + (q.level === "Vận dụng PTNK" ? "tag-red" : q.level === "Thông hiểu" ? "tag-amber" : "tag-green");
    qSourceTag.textContent = q.source;
    qText.textContent = q.text;

    if (q.visual) {
      qVisual.innerHTML = q.visual;
      qVisual.classList.remove("hidden");
    } else {
      qVisual.innerHTML = "";
      qVisual.classList.add("hidden");
    }

    explanationBox.classList.add("hidden");
    explanationBox.classList.remove("is-wrong");
    btnNext.classList.add("hidden");
    btnNext.textContent = session.index + 1 === total ? "Xem kết quả & Chấm điểm →" : "Câu tiếp theo →";

    optionsList.innerHTML = "";
    q.shuffledOptions.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "opt-btn";
      btn.innerHTML = `<span class="opt-letter">${LETTERS[idx]}</span><span>${optText}</span>`;
      btn.addEventListener("click", () => handleAnswer(idx));
      optionsList.appendChild(btn);
    });
  }

  function handleAnswer(selectedIdx) {
    const q = session.questions[session.index];
    const isCorrect = selectedIdx === q.shuffledAnswer;

    // Disable all options and highlight
    const buttons = optionsList.querySelectorAll(".opt-btn");
    buttons.forEach((b, idx) => {
      b.disabled = true;
      if (idx === q.shuffledAnswer) b.classList.add("correct");
      if (idx === selectedIdx && !isCorrect) b.classList.add("wrong");
    });

    session.answers.push({ q, selectedIdx, isCorrect });
    if (isCorrect) {
      session.correctCount++;
      if (!progress.mastered.includes(q.id)) progress.mastered.push(q.id);
      progress.mistakes = progress.mistakes.filter((id) => id !== q.id);
    } else {
      if (!progress.mistakes.includes(q.id)) progress.mistakes.push(q.id);
      progress.mastered = progress.mastered.filter((id) => id !== q.id);
    }
    saveProgress();

    quizScoreLive.textContent = `Đúng: ${session.correctCount}`;

    // Show immediate explanation
    expVerdict.textContent = isCorrect ? "✓ Chính xác! Bạn đã nắm đúng cơ chế." : `✕ Chưa đúng! Đáp án chuẩn là ${LETTERS[q.shuffledAnswer]}.`;
    expVerdict.className = `exp-verdict ${isCorrect ? "ok" : "no"}`;
    expBody.textContent = q.explanation;
    expTip.textContent = `💡 Mẹo thi PTNK: ${q.tip}`;
    explanationBox.classList.toggle("is-wrong", !isCorrect);
    explanationBox.classList.remove("hidden");
    btnNext.classList.remove("hidden");
  }

  function finishQuiz(timedOut = false) {
    if (session.timerId) clearInterval(session.timerId);
    const total = session.questions.length;
    const correct = session.correctCount;
    const score10 = ((correct / total) * 10).toFixed(1);

    progressBarFill.style.width = "100%";
    resScore10.textContent = score10;

    let badgeText = "Cần ôn lại thêm cơ chế!";
    if (score10 >= 8.5) badgeText = "Xuất sắc — Sẵn sàng cho Phần 1 PTNK!";
    else if (score10 >= 7.0) badgeText = "Tốt — Chỉ cần rà kỹ vài câu bẫy!";
    else if (score10 >= 5.0) badgeText = "Khá — Hãy xem kỹ giải thích các câu sai!";

    resultGradeBadge.textContent = timedOut ? `Hết giờ! • ${badgeText}` : badgeText;
    resSummary.textContent = `Bạn trả lời đúng ${correct} / ${total} câu (${Math.round((correct / total) * 100)}%). Các câu làm sai đã được lưu tự động vào Sổ lỗi sai.`;

    const wrongInSession = session.answers.filter((a) => !a.isCorrect);
    btnRetryMistakes.classList.toggle("hidden", wrongInSession.length === 0);

    reviewList.innerHTML = "";
    session.answers.forEach((item, i) => {
      const div = document.createElement("div");
      div.className = `review-item ${item.isCorrect ? "" : "rev-wrong"}`;
      const chosenText = item.q.shuffledOptions[item.selectedIdx];
      const rightText = item.q.shuffledOptions[item.q.shuffledAnswer];
      div.innerHTML = `
        <div class="rev-q">${item.isCorrect ? "✅" : "❌"} Câu ${i + 1}: ${item.q.text}</div>
        <div class="rev-ans">
          ${item.isCorrect
            ? `Bạn chọn đúng: <strong>${chosenText}</strong>`
            : `Bạn chọn: <span style="color:#c62828">${chosenText}</span><br/>Đáp án đúng: <strong style="color:#1b5e20">${rightText}</strong>`}
        </div>
        <div class="rev-exp"><strong>Cơ chế:</strong> ${item.q.explanation}</div>
      `;
      reviewList.appendChild(div);
    });

    showScreen("result");
  }

  // Event listeners
  btnHome.addEventListener("click", renderHome);
  btnBackHome.addEventListener("click", renderHome);
  btnNext.addEventListener("click", () => {
    if (session.index + 1 < session.questions.length) {
      session.index++;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      finishQuiz(false);
    }
  });
  btnRetryMistakes.addEventListener("click", () => startQuiz("mistakes"));

  document.querySelectorAll(".mode-card").forEach((card) => {
    card.addEventListener("click", () => startQuiz(card.dataset.mode));
  });

  document.getElementById("btn-reset-progress").addEventListener("click", () => {
    if (confirm("Bạn có chắc muốn xóa toàn bộ tiến độ và Sổ lỗi sai trên trình duyệt này không?")) {
      progress = { mastered: [], mistakes: [] };
      saveProgress();
      renderHome();
    }
  });

  // Init
  renderHome();
})();
