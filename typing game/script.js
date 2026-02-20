const words = [
  "html", "css", "javascript", "bootstrap",
  "coding", "developer", "react", "logic",
  "keyboard", "frontend"
];

const gameBox = document.getElementById("gameBox");
const input = document.getElementById("wordInput");
const scoreEl = document.getElementById("score");
const gameOverBox = document.getElementById("gameOver");
const finalScore = document.getElementById("finalScore");
const levelSelect = document.getElementById("level");

let score = 0;
let currentWord = "";
let fallInterval;
let speed;
let position = 0;

function startGame() {
  score = 0;
  scoreEl.textContent = score;
  input.disabled = false;
  input.focus();
  speed = Number(levelSelect.value);
  createWord();
}

function createWord() {
  gameBox.innerHTML = "";
  position = 0;

  currentWord = words[Math.floor(Math.random() * words.length)];

  const wordEl = document.createElement("div");
  wordEl.className = "word";
  wordEl.textContent = currentWord;
  gameBox.appendChild(wordEl);

  fallInterval = setInterval(() => {
    position += 10;
    wordEl.style.top = position + "px";

    if (position > 300) {
      endGame();
    }
  }, speed / 30);
}

input.addEventListener("input", () => {
  if (input.value === currentWord) {
    clearInterval(fallInterval);
    score++;
    scoreEl.textContent = score;
    input.value = "";
    createWord();
  }
});

function endGame() {
  clearInterval(fallInterval);
  input.disabled = true;
  finalScore.textContent = score;
  gameOverBox.classList.remove("d-none");
}