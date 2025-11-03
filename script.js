const startScreen = document.getElementById("start-screen");
const quizContainer = document.getElementById("quiz-container");
const endScreen = document.getElementById("end-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreText = document.getElementById("score-text");
const rewardText = document.getElementById("reward-text");

const questions = [
  { q: "Jak nazywa się najpopularniejsza metoda druku 3D polegająca na nakładaniu warstw tworzywa termoplastycznego?", a: ["SLA", "FDM", "SLS"], correct: 1 },
  { q: "Który z poniższych materiałów NIE jest używany w technologii FDM?", a: ["PLA", "ABS", "Aluminium"], correct: 2 },
  { q: "Jak nazywa się proces zamiany modelu 3D na plik z instrukcjami dla drukarki (G-code)?", a: ["Rendering", "Slicing", "Spooling"], correct: 1 },
  { q: "Jak określa się program przygotowujący model do druku (np. Cura, PrusaSlicer)?", a: ["Designer", "Compiler", "Slicer"], correct: 2 },
  { q: "W jakiej jednostce zazwyczaj podaje się wysokość warstwy w druku FDM?", a: ["Milimetry", "Cale", "Piksele"], correct: 0 },
  { q: "Który materiał jest biodegradowalny i łatwy w druku dla początkujących?", a: ["ABS", "PLA", "Nylon"], correct: 1 },
  { q: "Co oznacza skrót SLA?", a: ["Stereolithography", "Selective Laser Application", "Solid Layer Assembly"], correct: 0 },
  { q: "W technologii SLA utwardzanie żywicy odbywa się przy pomocy:", a: ["Światła UV", "Ciepła", "Ciśnienia"], correct: 0 },
  { q: "Jak nazywa się proces usuwania podpór po wydruku?", a: ["Postprocessing", "Spooling", "Extruding"], correct: 0 },
  { q: "Który parametr najbardziej wpływa na dokładność odwzorowania szczegółów modelu?", a: ["Prędkość druku", "Wysokość warstwy", "Temperatura dyszy"], correct: 1 },
  { q: "Co oznacza litera „G” w komendach G-code (np. G1, G28)?", a: ["Geometria", "Gradient", "Guide"], correct: 0 },
  { q: "Jak nazywa się część drukarki 3D, w której filament jest topiony i wytłaczany?", a: ["Extruder", "Nozzle", "Hotend"], correct: 2 },
  { q: "Co może spowodować zbyt niską temperaturę stołu przy druku z ABS?", a: ["Warping (odkształcenie modelu)", "Przegrzanie modelu", "Rozpuszczenie podpór"], correct: 0 },
  { q: "Która technologia wykorzystuje laser do spiekania proszku?", a: ["SLA", "FDM", "SLS"], correct: 2 },
  { q: "Co wpływa na dobrą przyczepność pierwszej warstwy do stołu?", a: ["Tylko temperatura stołu", "Poziomowanie stołu i parametry pierwszej warstwy", "Tylko rodzaj filamentu"], correct: 1 }
];

let current = 0;
let score = 0;

// Start quizu
startBtn.addEventListener("click", () => {
  startScreen.classList.add("fade-out");
  setTimeout(() => {
    startScreen.classList.add("hidden");
    quizContainer.classList.remove("hidden");
    quizContainer.classList.add("fade-in");
    showQuestion();
  }, 600);
});

function showQuestion() {
  answersEl.innerHTML = "";
  nextBtn.style.display = "none";
  const q = questions[current];
  questionEl.textContent = `${current + 1}. ${q.q}`;
  q.a.forEach((ans, i) => {
    const btn = document.createElement("button");
    btn.textContent = ans;
    btn.classList.add("answer-btn", "fade-in");
    btn.addEventListener("click", () => selectAnswer(i, q.correct, btn));
    answersEl.appendChild(btn);
  });
}

function selectAnswer(selected, correct, btn) {
  const buttons = answersEl.querySelectorAll("button");
  buttons.forEach(b => b.disabled = true);
  if (selected === correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }
  nextBtn.style.display = "inline-block";
}

nextBtn.addEventListener("click", () => {
  quizContainer.classList.add("fade-out");
  setTimeout(() => {
    quizContainer.classList.remove("fade-out");
    if (++current < questions.length) {
      showQuestion();
    } else {
      showScore();
    }
  }, 600);
});

function showScore() {
  quizContainer.classList.add("hidden");
  endScreen.classList.remove("hidden");
  endScreen.classList.add("fade-in");
  const percent = Math.round((score / questions.length) * 100);
  scoreText.textContent = `Twój wynik: ${score} / ${questions.length} (${percent}%)`;
  rewardText.innerHTML = percent >= 80 
    ? "🎉 Gratulacje! Zgłoś się po nagrodę 🎁" 
    : "Spróbuj ponownie, aby uzyskać lepszy wynik.";
}

restartBtn.addEventListener("click", () => {
  score = 0;
  current = 0;
  endScreen.classList.add("fade-out");
  setTimeout(() => {
    endScreen.classList.add("hidden");
    quizContainer.classList.remove("hidden");
    showQuestion();
  }, 600);
});
