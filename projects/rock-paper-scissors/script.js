/* ==========================================================================
   PROJECT 1: ROCK PAPER SCISSORS - JAVASCRIPT
   ========================================================================== */

// Store the scores in simple number variables
let playerScore = 0;
let computerScore = 0;
let drawScore = 0;

// Available choices in an array
const choices = ["rock", "paper", "scissors"];

// Cute emojis matching each choice
const emojis = {
  rock: "✊",
  paper: "✋",
  scissors: "✌️"
};

// Grab HTML elements we need to update
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const drawScoreEl = document.getElementById("draw-score");
const movesDisplayEl = document.getElementById("moves-display");
const resultMessageEl = document.getElementById("result-message");
const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("reset-btn");

// Function to pick a random choice for the computer
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

// Function to play one round
function playRound(playerChoice) {
  const computerChoice = getComputerChoice();

  // Show what both players picked
  movesDisplayEl.textContent =
    "You chose " + emojis[playerChoice] + " (" + playerChoice + ") " +
    "vs Computer chose " + emojis[computerChoice] + " (" + computerChoice + ")";

  // Decide the winner using simple if / else if / else statements
  if (playerChoice === computerChoice) {
    drawScore = drawScore + 1;
    resultMessageEl.textContent = "It's a Draw! 🤝";
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "paper" && computerChoice === "rock") ||
    (playerChoice === "scissors" && computerChoice === "paper")
  ) {
    playerScore = playerScore + 1;
    resultMessageEl.textContent = "You Win! 🎉";
  } else {
    computerScore = computerScore + 1;
    resultMessageEl.textContent = "Computer Wins! 💖";
  }

  // Update numbers on the screen
  updateScoreboard();
}

// Function to refresh the scoreboard display
function updateScoreboard() {
  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  drawScoreEl.textContent = drawScore;
}

// Add click listener to each emoji button
choiceButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const chosenMove = button.getAttribute("data-choice");
    playRound(chosenMove);
  });
});

// Reset everything back to 0 when Reset button is clicked
resetBtn.addEventListener("click", function () {
  playerScore = 0;
  computerScore = 0;
  drawScore = 0;
  updateScoreboard();
  movesDisplayEl.textContent = "Make your move to start!";
  resultMessageEl.textContent = "";
});
