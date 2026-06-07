let playerScore = 0;
let computerScore = 0;
let rounds = 0;
const maxRounds = 5;

// DOM elements
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");

const playerSelectionEl = document.getElementById("playerSelection");
const computerSelectionEl = document.getElementById("computerSelection");

const resultEl = document.getElementById("result");

const modal = document.getElementById("modal");
const winnerText = document.getElementById("winnerText");
const restartBtn = document.getElementById("restartBtn");

const buttons = document.querySelectorAll("button[data-choice]");

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * choices.length)];
}

function playRound(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "tie";
  }

  if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    return "player";
  }

  return "computer";
}

function updateUI(playerChoice, computerChoice, result) {
  playerSelectionEl.textContent = playerChoice;
  computerSelectionEl.textContent = computerChoice;

  if (result === "tie") {
    resultEl.textContent = "It's a tie!";
  } else if (result === "player") {
    resultEl.textContent = "You win this round!";
  } else {
    resultEl.textContent = "Computer wins this round!";
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
}

function checkGameEnd() {
  if (rounds < maxRounds) return;

  let message = "";

  if (playerScore > computerScore) {
    message = "You Win 🏆";
  } else if (computerScore > playerScore) {
    message = "Computer Wins 💻";
  } else {
    message = "It's a Tie 🤝";
  }

  winnerText.textContent = message;
  modal.classList.remove("hidden");
}

function handleClick(e) {
  const playerChoice = e.target.dataset.choice;
  const computerChoice = getComputerChoice();

  const result = playRound(playerChoice, computerChoice);

  rounds++;

  if (result === "player") playerScore++;
  if (result === "computer") computerScore++;

  updateUI(playerChoice, computerChoice, result);
  checkGameEnd();
}

buttons.forEach(btn => {
  btn.addEventListener("click", handleClick);
});

// Restart game
restartBtn.addEventListener("click", () => {
  playerScore = 0;
  computerScore = 0;
  rounds = 0;

  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;

  playerSelectionEl.textContent = "-";
  computerSelectionEl.textContent = "-";
  resultEl.textContent = "Make your choice";

  modal.classList.add("hidden");
});