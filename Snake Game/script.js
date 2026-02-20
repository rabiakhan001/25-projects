const board = document.getElementById("gameBoard");
const scoreEl = document.getElementById("score");
const pauseOverlay = document.getElementById("pauseOverlay");

let snake = [{ x: 10, y: 10 }];
let food = randomFood();
let direction = { x: 0, y: 0 };
let score = 0;
let speed = 160;
let gameInterval;
let isPaused = false;
let gameStarted = false;

/* Start Game */
startGame();

function startGame() {
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, speed);
}

/* Game Loop */
function gameLoop() {
    if (isPaused || !gameStarted) return;

    const head = {
        x: snake[0].x + direction.x,
        y: snake[0].y + direction.y
    };

    /* Wall collision */
    if (head.x < 0 || head.x >= 20 || head.y < 0 || head.y >= 20) {
        gameOver();
        return;
    }

    /* Self collision */
    for (let i = 1; i < snake.length; i++) {
        if (snake[i].x === head.x && snake[i].y === head.y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    /* Eat food */
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreEl.innerText = score;
        food = randomFood();

        if (speed > 70) {
            speed -= 6;
            startGame();
        }
    } else {
        snake.pop();
    }

    drawGame();
}

/* Draw Game */
function drawGame() {
    board.innerHTML = "";

    snake.forEach(part => {
        const div = document.createElement("div");
        div.className = "snake";
        div.style.gridColumnStart = part.x + 1;
        div.style.gridRowStart = part.y + 1;
        board.appendChild(div);
    });

    const foodDiv = document.createElement("div");
    foodDiv.className = "food";
    foodDiv.style.gridColumnStart = food.x + 1;
    foodDiv.style.gridRowStart = food.y + 1;
    board.appendChild(foodDiv);
}

/* Random Food */
function randomFood() {
    return {
        x: Math.floor(Math.random() * 20),
        y: Math.floor(Math.random() * 20)
    };
}

/* Controls */
document.addEventListener("keydown", e => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        gameStarted = true;
    }

    switch (e.key) {
        case "ArrowUp":
            if (direction.y === 0) direction = { x: 0, y: -1 };
            break;
        case "ArrowDown":
            if (direction.y === 0) direction = { x: 0, y: 1 };
            break;
        case "ArrowLeft":
            if (direction.x === 0) direction = { x: -1, y: 0 };
            break;
        case "ArrowRight":
            if (direction.x === 0) direction = { x: 1, y: 0 };
            break;
        case "p":
        case "P":
            togglePause();
            break;
    }
});

/* Pause */
function togglePause() {
    if (!gameStarted) return;
    isPaused = !isPaused;
    pauseOverlay.classList.toggle("d-none", !isPaused);
}

/* Restart */
function restartGame() {
    snake = [{ x: 10, y: 10 }];
    direction = { x: 0, y: 0 };
    score = 0;
    speed = 160;
    isPaused = false;
    gameStarted = false;
    scoreEl.innerText = score;
    pauseOverlay.classList.add("d-none");
    food = randomFood();
    drawGame();
    startGame();
}

/* Game Over */
function gameOver() {
    alert("Game Over! 🐍");
    restartGame();
}
