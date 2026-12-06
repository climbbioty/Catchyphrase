const phrases = [
  "Break the ice",
  "Piece of cake",
  "Under the weather",
  "Once in a blue moon",
  "Hit the nail on the head",
  "Spill the beans",
  "A blessing in disguise",
  "Cost an arm and a leg",
  "The ball is in your court",
  "Let the cat out of the bag"
];

const phraseBox = document.getElementById("phrase-box");
const startButton = document.getElementById("start-round");
const nextButton = document.getElementById("next-button");
const timerDisplay = document.getElementById("timer-display");
const roundStatus = document.getElementById("round-status");
const popup = document.getElementById("round-popup");

const team1Button = document.getElementById("team1-correct");
const team2Button = document.getElementById("team2-correct");
const noPointButton = document.getElementById("no-point");

const team1ScoreDisplay = document.getElementById("team1-score");
const team2ScoreDisplay = document.getElementById("team2-score");

const secondsPerRound = Number(sessionStorage.getItem("gameTimer")) || 60;
const totalRounds = Number(sessionStorage.getItem("gameRounds")) || 5;

let currentRound = 1;
let team1Score = 0;
let team2Score = 0;
let timeLeft = secondsPerRound;
let timerId = null;

function showRandomPhrase() {
  const phrase = phrases[Math.floor(Math.random() * phrases.length)];
  phraseBox.textContent = phrase;
}

function updateScores() {
  team1ScoreDisplay.textContent = team1Score;
  team2ScoreDisplay.textContent = team2Score;
}

function updateRoundStatus() {
  roundStatus.textContent = `Round ${currentRound} of ${totalRounds}`;
}

function startRound() {
  if (timerId !== null || currentRound > totalRounds) return;

  timeLeft = secondsPerRound;
  timerDisplay.textContent = `${timeLeft} seconds`;
  startButton.disabled = true;
  nextButton.disabled = false;
  showRandomPhrase();

  timerId = setInterval(() => {
    timeLeft -= 1;
    timerDisplay.textContent = `${timeLeft} seconds`;

    if (timeLeft <= 0) {
      endRound();
    }
  }, 1000);
}

function endRound() {
  clearInterval(timerId);
  timerId = null;
  nextButton.disabled = true;
  timerDisplay.textContent = "Time’s up!";
  popup.hidden = false;
}

function awardPoint(team) {
  if (team === 1) team1Score += 1;
  if (team === 2) team2Score += 1;
  updateScores();
  finishRound();
}

function finishRound() {
  popup.hidden = true;
  currentRound += 1;

  if (currentRound > totalRounds) {
    roundStatus.textContent = "Game over!";
    timerDisplay.textContent = `Final score: ${team1Score}–${team2Score}`;
    startButton.disabled = true;
    nextButton.disabled = true;
    return;
  }

  updateRoundStatus();
  timerDisplay.textContent = "Ready?";
  startButton.disabled = false;
}

startButton.addEventListener("click", startRound);
nextButton.addEventListener("click", showRandomPhrase);
team1Button.addEventListener("click", () => awardPoint(1));
team2Button.addEventListener("click", () => awardPoint(2));
noPointButton.addEventListener("click", finishRound);

updateScores();
updateRoundStatus();
showRandomPhrase();
