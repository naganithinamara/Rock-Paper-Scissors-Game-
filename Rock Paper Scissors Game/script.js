const WINNING_SCORE = 5;

const emojis = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

// what each choice beats
const beats = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper"
};

let playerScore = 0;
let computerScore = 0;
let gameOver = false;

const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const playerChoiceEl = document.getElementById("player-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const messageEl = document.getElementById("message");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");

function getComputerChoice() {
  const options = ["rock", "paper", "scissors"];
  const index = Math.floor(Math.random() * options.length);
  return options[index];
}

function getResult(player, computer) {
  if (player === computer) return "draw";
  if (beats[player] === computer) return "win";
  return "lose";
}

function setMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = "message " + type;
}

function playRound(playerChoice) {
  if (gameOver) return;

  const computerChoice = getComputerChoice();
  const result = getResult(playerChoice, computerChoice);

  playerChoiceEl.textContent = emojis[playerChoice];
  computerChoiceEl.textContent = emojis[computerChoice];

  if (result === "win") {
    playerScore++;
    setMessage(playerChoice + " beats " + computerChoice + ". You win this round!", "win");
  } else if (result === "lose") {
    computerScore++;
    setMessage(computerChoice + " beats " + playerChoice + ". You lose this round.", "lose");
  } else {
    setMessage("Both picked " + playerChoice + ". It's a draw.", "draw");
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;

  checkMatchEnd();
}

function checkMatchEnd() {
  if (playerScore === WINNING_SCORE) {
    setMessage("You won the match! Press Reset to play again.", "win");
    endGame();
  } else if (computerScore === WINNING_SCORE) {
    setMessage("Computer won the match. Press Reset to try again.", "lose");
    endGame();
  }
}

function endGame() {
  gameOver = true;
  choiceButtons.forEach(function (btn) {
    btn.disabled = true;
  });
}

function resetGame() {
  playerScore = 0;
  computerScore = 0;
  gameOver = false;

  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  playerChoiceEl.textContent = "❔";
  computerChoiceEl.textContent = "❔";
  setMessage("Choose one to start.", "");

  choiceButtons.forEach(function (btn) {
    btn.disabled = false;
  });
}

choiceButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    playRound(btn.dataset.choice);
  });
});

resetBtn.addEventListener("click", resetGame);
