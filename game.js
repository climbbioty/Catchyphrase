const phraseCategories = {


  
};

function getRandomPhrase(category) {
  const phrases = phraseCategories[category];
  return phrases[Math.floor(Math.random() * phrases.length)];
}

const categorySelect = document.getElementById("category");

function showRandomPhrase() {
  const category = categorySelect.value;
  phraseBox.textContent = getRandomPhrase(category);
}

const phraseBox = document.getElementById("phrase-box");
const startButton = document.getElementById("start-round");
const nextButton = document.getElementById("next-button");
const timerDisplay = document.getElementById("timer-display");
const roundStatus = document.getElementById("round-status");
const popup = document.getElementById("round-popup");

const team1Button = document.getElementById("team1-correct");
const team2Button = document.getElementById("team2-correct");

const team1ScoreDisplay = document.getElementById("team1-score");
const team2ScoreDisplay = document.getElementById("team2-score");

const secondsPerRound = Number(sessionStorage.getItem("gameTimer"));
const totalRounds = Number(sessionStorage.getItem("gameRounds"));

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

  timeLeft = secondsPerRound;
startTicking();
}

function endRound() {
  clearInterval(timerId);
  timerId = null;
  nextButton.disabled = true;
  timerDisplay.textContent = "Time’s up!";
  popup.hidden = false;
    stopTicking();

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
    launchConfetti();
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

updateScores();
updateRoundStatus();
showRandomPhrase();

function launchConfetti() {
  const canvas = document.createElement("canvas");

  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "9999"
  });

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.append(canvas);

  const context = canvas.getContext("2d");
  const colors = ["#fff", "#0d70bd"];

  const pieces = Array.from({ length: 180 }, () => ({
    x: Math.random() * canvas.width,
    y: -Math.random() * canvas.height,
    width: 5 + Math.random() * 7,
    height: 8 + Math.random() * 9,
    speed: 2 + Math.random() * 4,
    drift: (Math.random() - 0.5) * 2,
    rotation: Math.random() * Math.PI,
    spin: (Math.random() - 0.5) * 0.12,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  const startTime = performance.now();

  function animate(now) {
    context.clearRect(0, 0, canvas.width, canvas.height);

    for (const piece of pieces) {
      piece.y += piece.speed;
      piece.x += piece.drift;
      piece.rotation += piece.spin;

      context.save();
      context.translate(piece.x, piece.y);
      context.rotate(piece.rotation);
      context.fillStyle = piece.color;
      context.fillRect(
        -piece.width / 2,
        -piece.height / 2,
        piece.width,
        piece.height
      );
      context.restore();
    }

    if (now - startTime < 4500) {
      requestAnimationFrame(animate);
    } else {
      canvas.remove();
    }
  }

  requestAnimationFrame(animate);
}

let audioContext;
let soundTimeout = null;

function playTick() {
  if (!audioContext) return;

  const oscillator = audioContext.createOscillator();
  const volume = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = 700;
  volume.gain.value = 0.08;

  oscillator.connect(volume);
  volume.connect(audioContext.destination);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.08);
}

function scheduleTick() {
  const elapsed = secondsPerRound - timeLeft;
  const fifth = Math.min(
    4,
    Math.floor(elapsed / (secondsPerRound / 5))
  );

  // Each fifth gets faster; the final fifth is fastest.
  const tickDelays = [1200, 950, 700, 500, 300];

  playTick();
  soundTimeout = setTimeout(scheduleTick, tickDelays[fifth]);
}

function startTicking() {
  audioContext = audioContext || new AudioContext();
  audioContext.resume();
  scheduleTick();
}

function stopTicking() {
  clearTimeout(soundTimeout);
  soundTimeout = null;
}

const exitButton = document.getElementById("exit-game");

if (exitButton) {
  exitButton.addEventListener("click", () => {
    clearInterval(timerId);
    stopTicking();
    window.location.href = "index.html";
  });
}
