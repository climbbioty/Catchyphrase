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
const correctButton = document.querySelector(".correct-button");

if (phraseBox) {
  phraseBox.textContent =
    sessionStorage.getItem("currentPhrase") || getRandomPhrase();

  sessionStorage.setItem("currentPhrase", phraseBox.textContent);
}

if (startButton) {
  startButton.addEventListener("click", () => {
    sessionStorage.setItem("currentPhrase", getRandomPhrase());
    window.location.href = "game.html";
  });
}

if (correctButton && phraseBox) {
  correctButton.addEventListener("click", () => {
    const nextPhrase = getRandomPhrase();
    phraseBox.textContent = nextPhrase;
    sessionStorage.setItem("currentPhrase", nextPhrase);
  });
}
