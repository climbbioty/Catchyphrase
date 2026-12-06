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

function getRandomPhrase() {
  return phrases[Math.floor(Math.random() * phrases.length)];
}

const phraseBox = document.getElementById("phrase-box");
const startButton = document.getElementById("start-game");
const passButton = document.getElementById("pass-button");
const team1CorrectButton = document.getElementById("team1-correct");
const team2CorrectButton = document.getElementById("team2-correct");

function showRandomPhrase() {
  if (!phraseBox) return;

  const nextPhrase = getRandomPhrase();
  phraseBox.textContent = nextPhrase;
  sessionStorage.setItem("currentPhrase", nextPhrase);
}

// Show the saved phrase or choose one when game.html opens
if (phraseBox) {
  phraseBox.textContent =
    sessionStorage.getItem("currentPhrase") || getRandomPhrase();

  sessionStorage.setItem("currentPhrase", phraseBox.textContent);
}

// Start game: choose a phrase, then open game.html
if (startButton) {
  startButton.addEventListener("click", () => {
    sessionStorage.setItem("currentPhrase", getRandomPhrase());
    window.location.href = "game.html";
  });
}

// Each game button displays a new phrase
[passButton, team1CorrectButton, team2CorrectButton].forEach((button) => {
  if (button) {
    button.addEventListener("click", showRandomPhrase);
  }
});

let team1Score = Number(sessionStorage.getItem("team1Score")) || 0;
let team2Score = Number(sessionStorage.getItem("team2Score")) || 0;

const team1ScoreDisplay = document.getElementById("team1-score");
const team2ScoreDisplay = document.getElementById("team2-score");
const team1CorrectButton = document.getElementById("team1-correct");
const team2CorrectButton = document.getElementById("team2-correct");

function updateScoreDisplays() {
  if (team1ScoreDisplay) {
    team1ScoreDisplay.textContent = team1Score;
  }

  if (team2ScoreDisplay) {
    team2ScoreDisplay.textContent = team2Score;
  }
}

if (team1CorrectButton) {
  team1CorrectButton.addEventListener("click", () => {
    team1Score += 1;
    sessionStorage.setItem("team1Score", team1Score);
    updateScoreDisplays();
  });
}

if (team2CorrectButton) {
  team2CorrectButton.addEventListener("click", () => {
    team2Score += 1;
    sessionStorage.setItem("team2Score", team2Score);
    updateScoreDisplays();
  });
}

updateScoreDisplays();
