// ---- State ----
let currentTheme = null;
let currentIndex = 0;
let isFlipped = false;

// Quiz state
let quizQuestions = [];
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

// ---- DOM refs ----
const homeScreen = document.getElementById("home-screen");
const flashcardScreen = document.getElementById("flashcard-screen");
const themeGrid = document.getElementById("theme-grid");
const themeTitle = document.getElementById("theme-title");
const progressText = document.getElementById("progress-text");
const card = document.getElementById("card");
const chineseEl = document.getElementById("chinese");
const pinyinEl = document.getElementById("pinyin");
const frenchEl = document.getElementById("french");
const progressBar = document.getElementById("progress-bar");

// ---- Build theme grid ----
function renderThemes() {
  themeGrid.innerHTML = "";
  themes.forEach((theme) => {
    const div = document.createElement("div");
    div.className = "theme-card";
    div.innerHTML = `
      <span class="emoji">${theme.emoji}</span>
      <span class="name">${theme.name}</span>
      <span class="count">${theme.words.length} mots</span>
    `;
    div.addEventListener("click", () => openTheme(theme));
    themeGrid.appendChild(div);
  });
}

// ---- Open a theme ----
function openTheme(theme) {
  currentTheme = theme;
  currentIndex = 0;
  isFlipped = false;

  themeTitle.textContent = `${theme.emoji} ${theme.name}`;
  homeScreen.style.display = "none";
  flashcardScreen.style.display = "block";

  showCard();
  speak(theme.words[0].chinese);
}

// ---- Show current card ----
function showCard() {
  const word = currentTheme.words[currentIndex];
  const total = currentTheme.words.length;

  chineseEl.textContent = word.chinese;
  pinyinEl.textContent = word.pinyin;
  frenchEl.textContent = word.french;

  progressText.textContent = `${currentIndex + 1} / ${total}`;
  progressBar.style.width = `${((currentIndex + 1) / total) * 100}%`;

  // Reset flip
  isFlipped = false;
  card.classList.remove("flipped");
}

// ---- Flip card ----
function flipCard() {
  isFlipped = !isFlipped;
  card.classList.toggle("flipped", isFlipped);
}

// ---- Navigation ----
function prevCard() {
  if (currentIndex > 0) {
    currentIndex--;
    showCard();
    speak(currentTheme.words[currentIndex].chinese);
  }
}

function nextCard() {
  if (currentIndex < currentTheme.words.length - 1) {
    currentIndex++;
    showCard();
    speak(currentTheme.words[currentIndex].chinese);
  }
}

// ---- Go home ----
function goHome() {
  speechSynthesis.cancel();
  homeScreen.style.display = "block";
  flashcardScreen.style.display = "none";
  currentTheme = null;
}

function goHomeFromQuiz() {
  document.getElementById("result-screen").style.display = "none";
  homeScreen.style.display = "block";
  currentTheme = null;
}

function quitQuiz() {
  document.getElementById("quiz-screen").style.display = "none";
  flashcardScreen.style.display = "block";
}

// ---- Speech ----
function speak(text) {
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "zh-CN";
  utter.rate = 0.8;
  speechSynthesis.speak(utter);
}

function speakCurrent() {
  if (currentTheme) {
    speak(currentTheme.words[currentIndex].chinese);
  }
}

// ---- Keyboard support ----
document.addEventListener("keydown", (e) => {
  if (!currentTheme) return;
  if (e.key === "ArrowLeft") prevCard();
  else if (e.key === "ArrowRight") nextCard();
  else if (e.key === " " || e.key === "Enter") {
    e.preventDefault();
    flipCard();
  }
});

// ---- Swipe support ----
let touchStartX = 0;
document.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].clientX;
});

document.addEventListener("touchend", (e) => {
  if (!currentTheme) return;
  const diff = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) prevCard();
    else nextCard();
  }
});

// ---- Quiz ----

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function startQuiz() {
  if (!currentTheme) return;

  // Pick up to 10 random questions
  const words = shuffle(currentTheme.words);
  const count = Math.min(10, words.length);
  quizQuestions = words.slice(0, count);
  quizIndex = 0;
  quizScore = 0;

  flashcardScreen.style.display = "none";
  document.getElementById("result-screen").style.display = "none";
  document.getElementById("quiz-screen").style.display = "block";
  document.getElementById("quiz-theme-title").textContent = `🎯 Quiz : ${currentTheme.name}`;

  showQuizQuestion();
}

function showQuizQuestion() {
  quizAnswered = false;
  const q = quizQuestions[quizIndex];
  const total = quizQuestions.length;

  document.getElementById("quiz-chinese").textContent = q.chinese;
  document.getElementById("quiz-pinyin").textContent = q.pinyin;
  document.getElementById("quiz-progress-text").textContent = `${quizIndex + 1} / ${total}`;
  document.getElementById("quiz-progress-bar").style.width = `${((quizIndex + 1) / total) * 100}%`;

  speak(q.chinese);

  // Build 4 choices: 1 correct + 3 wrong from all themes
  const allWords = themes.flatMap((t) => t.words);
  const wrongPool = allWords.filter((w) => w.french !== q.french);
  const wrongChoices = shuffle(wrongPool).slice(0, 3);
  const choices = shuffle([q, ...wrongChoices]);

  const container = document.getElementById("quiz-choices");
  container.innerHTML = "";
  choices.forEach((choice) => {
    const btn = document.createElement("button");
    btn.className = "quiz-choice-btn";
    btn.textContent = choice.french;
    btn.addEventListener("click", () => handleAnswer(btn, choice.french === q.french, q.french));
    container.appendChild(btn);
  });
}

function handleAnswer(btn, isCorrect, correctAnswer) {
  if (quizAnswered) return;
  quizAnswered = true;

  // Disable all buttons and show correct/wrong
  const buttons = document.querySelectorAll(".quiz-choice-btn");
  buttons.forEach((b) => {
    b.disabled = true;
    if (b.textContent === correctAnswer) {
      b.classList.add("correct");
    }
  });

  if (isCorrect) {
    quizScore++;
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
  }

  // Move to next question after a short delay
  setTimeout(() => {
    quizIndex++;
    if (quizIndex < quizQuestions.length) {
      showQuizQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  document.getElementById("quiz-screen").style.display = "none";
  const resultScreen = document.getElementById("result-screen");
  resultScreen.style.display = "block";

  const total = quizQuestions.length;
  const scoreEl = document.getElementById("result-score");
  const messageEl = document.getElementById("result-message");
  const pandaEl = document.getElementById("panda-celebration");
  const confettiEl = document.getElementById("confetti-container");

  scoreEl.textContent = `${quizScore} / ${total}`;

  // Clear previous confetti
  confettiEl.innerHTML = "";
  pandaEl.classList.remove("show");

  if (quizScore >= 8) {
    scoreEl.style.color = "#27ae60";
    messageEl.textContent = "Incroyable ! Tu parles presque chinois !";
    messageEl.style.color = "#27ae60";
    pandaEl.classList.add("show");
    launchConfetti(confettiEl);
  } else if (quizScore >= 5) {
    scoreEl.style.color = "#f39c12";
    messageEl.textContent = "Pas mal ! Continue de t'entraîner !";
    messageEl.style.color = "#f39c12";
  } else {
    scoreEl.style.color = "#e74c3c";
    messageEl.textContent = "Révise encore les cartes, tu vas y arriver !";
    messageEl.style.color = "#e74c3c";
  }
}

function launchConfetti(container) {
  const colors = ["#e74c3c", "#f39c12", "#27ae60", "#3498db", "#9b59b6", "#ff69b4", "#ffd700"];
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "%";
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = (2 + Math.random() * 2) + "s";
    confetti.style.animationDelay = Math.random() * 1.5 + "s";
    confetti.style.width = (6 + Math.random() * 8) + "px";
    confetti.style.height = (6 + Math.random() * 8) + "px";
    container.appendChild(confetti);
  }
  // Clean up confetti after animation
  setTimeout(() => { container.innerHTML = ""; }, 5000);
}

// ---- Init ----
renderThemes();
