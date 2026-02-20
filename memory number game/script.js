const displayBox = document.getElementById("displayBox");
const userInput = document.getElementById("userInput");
const levelEl = document.getElementById("level");
const gameOverBox = document.getElementById("gameOver");
const finalLevel = document.getElementById("finalLevel");

let level = 1;
let numberSequence = "";

function startGame() {
  userInput.value = "";
  userInput.disabled = true;
  displayBox.textContent = "Get Ready...";
  
  setTimeout(showNumbers, 1000);
}

function showNumbers() {
  numberSequence = "";

  for (let i = 0; i < level; i++) {
    numberSequence += Math.floor(Math.random() * 10);
  }

  displayBox.textContent = numberSequence;

  setTimeout(hideNumbers, 1500 + level * 500);
}

function hideNumbers() {
  displayBox.textContent = "❓❓❓";
  userInput.disabled = false;
  userInput.focus();
}

function checkAnswer() {
  if (userInput.value === numberSequence) {
    level++;
    levelEl.textContent = level;
    startGame();
  } else {
    endGame();
  }
}

function endGame() {
  finalLevel.textContent = level;
  gameOverBox.classList.remove("d-none");
}