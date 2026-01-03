let score = 0;
let time = 30;
let gameTimer, moleTimer;
let lastCell = -1;
let startBtn = document.getElementById("startBtn");
let restartBtn = document.getElementById("restartBtn");
let startScreen = document.getElementById("startScreen");
let gameScreen = document.getElementById("gameScreen");
let gameOverScreen = document.getElementById("gameOverScreen");
let scoreDisplay = document.getElementById("score");
let timeDisplay = document.getElementById("time");
let finalScore = document.getElementById("finalScore");
let grid = document.getElementById("grid");
let cells = [];

function startGame() {
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    gameOverScreen.classList.add("hidden");

    score = 0;
    time = 50;
    lastCell = -1;
    scoreDisplay.innerText = score;
    timeDisplay.innerText = time;

    createGrid();
    gameTimer = setInterval(countDown, 1000);
    moleTimer = setInterval(showMole, 600);
}

function createGrid() {
    grid.innerHTML = "";
    cells = [];
    for (let i = 0; i < 9; i++) {
        let cell = document.createElement("div");
        cell.className = "cell";
        cell.addEventListener("click", hitMole);
        grid.appendChild(cell);
        cells.push(cell);
    }
}

function showMole() {
    cells.forEach(c => c.innerHTML = "");

    let rand;
    do {
        rand = Math.floor(Math.random() * 9);
    } while (rand === lastCell);

    lastCell = rand;
    let mole = document.createElement("div");
    mole.className = "mole";
    cells[rand].appendChild(mole);
}

function hitMole(e) {
    if (e.target.classList.contains("mole")) {
        score++;
        scoreDisplay.innerText = score;
        e.target.remove();
    }
}

function countDown() {
    time--;
    timeDisplay.innerText = time;
    if (time <= 0) endGame();
}

function endGame() {
    clearInterval(gameTimer);
    clearInterval(moleTimer);
    gameScreen.classList.add("hidden");
    gameOverScreen.classList.remove("hidden");
    finalScore.innerText = score;
}

function restartGame() {
    startGame();
}

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);
