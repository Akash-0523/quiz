// Get user name on Home page
const startBtn = document.getElementById("startBtn");
const usernameInput = document.getElementById("username");
if(startBtn) {
  startBtn.addEventListener("click", () => {
    const name = usernameInput.value.trim();
    if(name === "") {
      alert("Please enter your name!");
    } else {
      localStorage.setItem("quizUsername", name);
      window.location.href = "quiz.html";
    }
  });
}

// Questions Array
const questions = [
  { question: "What is the capital of France?", options: ["London", "Berlin", "Paris", "Madrid"], answer: 2 },
  { question: "Which language runs in a web browser?", options: ["Python", "C", "JavaScript", "Java"], answer: 2 },
  { question: "What does CSS stand for?", options: ["Central Style Sheets", "Cascading Style Sheets", "Cascading Simple Sheets", "Computer Style Sheets"], answer: 1 },
  { question: "Which HTML tag is used for an unordered list?", options: ["<ul>", "<ol>", "<li>", "<list>"], answer: 0 },
  { question: "What is 5 + 7?", options: ["10", "11", "12", "13"], answer: 2 },
  { question: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Jupiter", "Venus"], answer: 1 },
  { question: "Which company developed the Java programming language?", options: ["Microsoft", "Sun Microsystems", "Google", "Apple"], answer: 1 },
  { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Markup Language", "HyperText Markdown Language", "Hyperlink Markup Language"], answer: 0 },
  { question: "Which of these is a JavaScript framework?", options: ["Django", "React", "Laravel", "Spring"], answer: 1 },
  { question: "What is the boiling point of water at sea level?", options: ["90°C", "100°C", "120°C", "80°C"], answer: 1 }
];

// Variables
let currentQuestion = 0;
let score = 0;
let timeLeft = 30; // 30s per question
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next");
const progressBar = document.getElementById("progress-bar");
const timerEl = document.getElementById("time");

// Show Question
function showQuestion() {
  if (!questionEl) return; // not quiz page
  const q = questions[currentQuestion];
  questionEl.innerText = q.question;
  const optionButtons = optionsEl.querySelectorAll(".option");
  optionButtons.forEach((btn, index) => {
    btn.innerText = q.options[index];
    btn.onclick = () => {
      if(index === q.answer) score++;
      currentQuestion++;
      updateProgress();
      if(currentQuestion < questions.length) showQuestion();
      else showResult();
    };
  });
  resetTimer();
}

// Progress Bar
function updateProgress() {
  if (!progressBar) return;
  const progress = ((currentQuestion)/questions.length)*100;
  progressBar.style.width = progress + "%";
}

// Timer
let timerInterval;
function resetTimer() {
  clearInterval(timerInterval);
  timeLeft = 30;
  if(timerEl) timerEl.innerText = timeLeft;
  timerInterval = setInterval(() => {
    timeLeft--;
    if(timerEl) timerEl.innerText = timeLeft;
    if(timeLeft <= 0) {
      clearInterval(timerInterval);
      currentQuestion++;
      updateProgress();
      if(currentQuestion < questions.length) showQuestion();
      else showResult();
    }
  }, 1000);
}

// Show Result
function showResult() {
  clearInterval(timerInterval);
  const username = localStorage.getItem("quizUsername") || "Guest";
  localStorage.setItem("quizScore", score); // store locally

  if(document.getElementById("result-container")) {
    document.getElementById("result-container").innerHTML = `
      <h2>${username}, Your Score: ${score} / ${questions.length}</h2>
      <a href="index.html" class="btn">Retake Quiz</a>
    `;
  } else {
    document.body.innerHTML = `
      <div class="container">
        <h2>${username}, Your Score: ${score} / ${questions.length}</h2>
        <a href="index.html" class="btn">Retake Quiz</a>
      </div>
    `;
  }
}

// Initialize
showQuestion();

