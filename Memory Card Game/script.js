const icons = ["🍎","🍌","🍇","🍓","🍍","🥝","🍒","🍉"];
let cards = [...icons, ...icons];
let flippedCards = [];
let matchedCount = 0;
let moves = 0;
let time = 0;
let timerInterval;

const board = document.getElementById("gameBoard");
const movesEl = document.getElementById("moves");
const timerEl = document.getElementById("timer");
const winMessage = document.getElementById("winMessage");

/* Start Game */
startGame();

function startGame() {
    board.innerHTML = "";
    flippedCards = [];
    matchedCount = 0;
    moves = 0;
    time = 0;
    winMessage.classList.add("d-none");
    movesEl.innerText = moves;
    timerEl.innerText = time;

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        time++;
        timerEl.innerText = time;
    }, 1000);

    shuffle(cards);

    cards.forEach(icon => {
        const card = document.createElement("div");
        card.className = "card-item";
        card.innerHTML = `
            <div class="card-inner">
                <div class="card-front">❓</div>
                <div class="card-back">${icon}</div>
            </div>
        `;
        card.addEventListener("click", () => flipCard(card, icon));
        board.appendChild(card);
    });
}

/* Flip Card */
function flipCard(card, icon) {
    if (flippedCards.length === 2 || card.classList.contains("flip")) return;

    card.classList.add("flip");
    flippedCards.push({ card, icon });

    if (flippedCards.length === 2) {
        moves++;
        movesEl.innerText = moves;

        setTimeout(checkMatch, 700);
    }
}

/* Check Match */
function checkMatch() {
    const [first, second] = flippedCards;

    if (first.icon === second.icon) {
        matchedCount += 2;

        if (matchedCount === cards.length) {
            clearInterval(timerInterval);
            winMessage.classList.remove("d-none");
        }
    } else {
        first.card.classList.remove("flip");
        second.card.classList.remove("flip");
    }

    flippedCards = [];
}

/* Restart */
function restartGame() {
    startGame();
}

/* Shuffle Cards */
function shuffle(array) {
    array.sort(() => Math.random() - 0.5);
}
