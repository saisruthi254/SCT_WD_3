const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;
let mode = "player"; 

const winConditions = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", handleClick);
});
function makeMove(index, player) {
  board[index] = player;
  cells[index].innerText = player;

  checkWinner();
}
function computerMove() {
  let emptyCells = [];

  board.forEach((val, i) => {
    if (val === "") emptyCells.push(i);
  });

  let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];

  makeMove(randomIndex, "O");
}
function handleClick() {
  const index = this.getAttribute("data-index");

  if (board[index] !== "" || !gameActive) return;

  makeMove(index, currentPlayer);

  if (mode === "computer" && gameActive && currentPlayer === "O") {
    setTimeout(computerMove, 500); // small delay
  }
}

function checkWinner() {
  let won = false;

  for (let condition of winConditions) {
    let [a, b, c] = condition;

    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      won = true;
      cells[a].classList.add("win");
      cells[b].classList.add("win");
      cells[c].classList.add("win");
      break;
    }
  }

  if (won) {
    statusText.innerText = `${currentPlayer} Wins!`;
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusText.innerText = "Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Player ${currentPlayer}'s Turn`;
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "X";

  cells.forEach(cell => cell.innerText = "");
  statusText.innerText = "";

  cells.forEach(cell => {
  cell.innerText = "";
  cell.classList.remove("win");
});
}
function setMode(selectedMode) {
  mode = selectedMode;
  resetGame();
}