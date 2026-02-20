let playerScore = 0;
let computerScore = 0;

const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const resultText = document.getElementById("resultText");

const choices = ["rock", "paper", "scissors"];

function playGame(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    if (playerChoice === computerChoice) {
        resultText.textContent = "🤝 It's a Draw!";
        return;
    }

    if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        playerScore++;
        resultText.textContent = "🎉 You Win!";
    } else {
        computerScore++;
        resultText.textContent = "😅 Computer Wins!";
    }

    playerScoreEl.textContent = playerScore;
    computerScoreEl.textContent = computerScore;
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    playerScoreEl.textContent = 0;
    computerScoreEl.textContent = 0;
    resultText.textContent = "";
}
