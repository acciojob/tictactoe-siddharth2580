const setupScreen = document.getElementById("setup-screen");
const gameScreen = document.getElementById("game-screen");
const player1Input = document.getElementById("player1");
const player2Input = document.getElementById("player2");
const submitBtn = document.getElementById("submit");
const messageDiv = document.querySelector(".message");
const cells = document.querySelectorAll(".cell");

let player1 = "";
let player2 = "";
let currentPlayerName = "";
let currentSymbol = "x";
let gameOver = false;
let boardState = Array(9).fill("");

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function updateTurnMessage() {
  messageDiv.textContent = `${currentPlayerName}, you're up`;
}

function checkWinner() {
  for (const combo of winningCombos) {
    const [a, b, c] = combo;
    if (
      boardState[a] &&
      boardState[a] === boardState[b] &&
      boardState[a] === boardState[c]
    ) {
      combo.forEach((index) => {
        cells[index].classList.add("win");
      });
      return true;
    }
  }
  return false;
}

submitBtn.addEventListener("click", () => {
  player1 = player1Input.value.trim() || "Player 1";
  player2 = player2Input.value.trim() || "Player 2";

  currentPlayerName = player1;
  currentSymbol = "x";
  gameOver = false;
  boardState = Array(9).fill("");

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("win");
  });

  setupScreen.style.display = "none";
  gameScreen.style.display = "block";
  updateTurnMessage();
});

cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (gameOver || boardState[index] !== "") {
      return;
    }

    boardState[index] = currentSymbol;
    cell.textContent = currentSymbol;

    if (checkWinner()) {
      messageDiv.textContent = `${currentPlayerName} congratulations you won!`;
      gameOver = true;
      return;
    }

    if (currentSymbol === "x") {
      currentSymbol = "o";
      currentPlayerName = player2;
    } else {
      currentSymbol = "x";
      currentPlayerName = player1;
    }

    updateTurnMessage();
  });
});