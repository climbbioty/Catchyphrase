const phraseCategories = {
  const phraseCategories = {
  Animals: [
    "Golden retriever", "House cat", "Polar bear", "Red fox", "Gray wolf",
    "Bald eagle", "Snowy owl", "Sea turtle", "Blue whale", "Killer whale",
    "Dolphin pod", "Great white", "Hammerhead shark", "Jellyfish sting", "Hermit crab",
    "Monarch butterfly", "Honey bee", "Ladybug", "Praying mantis", "Tree frog",
    "Bullfrog", "Garter snake", "King cobra", "Green iguana", "Chameleon",
    "Komodo dragon", "Mountain goat", "Bighorn sheep", "Wild horse", "Donkey",
    "Baby pig", "Jersey cow", "Alpaca", "Llama", "Red panda",
    "Giant panda", "Koala bear", "Kangaroo pouch", "Wombat", "Platypus",
    "Meerkat", "Ring-tailed lemur", "Capuchin monkey", "Chimpanzee", "Silverback gorilla",
    "African elephant", "Giraffe neck", "Zebra stripes", "Cheetah sprint", "Peacock feathers"
  ],

  Food: [
    "Apple pie", "Blueberry muffin", "Chocolate cake", "Carrot cake", "Lemon tart",
    "Ice cream", "Cotton candy", "Peanut butter", "Jelly sandwich", "Grilled cheese",
    "French fries", "Mashed potatoes", "Baked beans", "Cornbread", "Chicken soup",
    "Tomato soup", "Taco salad", "Beef taco", "Fish sticks", "Chicken nuggets",
    "Pancake stack", "Maple syrup", "French toast", "Scrambled eggs", "Deviled eggs",
    "Macaroni cheese", "Spaghetti sauce", "Garlic bread", "Pepperoni pizza", "Cheese pizza",
    "Sushi roll", "Dumpling soup", "Fried rice", "Spring roll", "Potato salad",
    "Fruit salad", "Green beans", "Sweet corn", "Watermelon slice", "Pumpkin soup",
    "Grilled salmon", "Roast chicken", "Beef stew", "Hot dog", "Hamburger bun",
    "Pickle jar", "Pudding cup", "Cinnamon roll", "Chocolate chip", "Gummy bears"
  ],

  Household: [
    "Coffee table", "Dining chair", "Floor lamp", "Desk drawer", "Bookshelf",
    "Kitchen sink", "Toaster oven", "Paper towel", "Dish soap", "Laundry basket",
    "Washing machine", "Dryer sheet", "Vacuum cleaner", "Dustpan", "Broom closet",
    "Garden hose", "Front porch", "Doorbell ring", "Window shade", "Curtain rod",
    "Bed frame", "Alarm clock", "Pillowcase", "Blanket fort", "Nightstand",
    "Bathroom mirror", "Toilet paper", "Shower curtain", "Bath towel", "Soap dish",
    "Refrigerator door", "Freezer burn", "Oven mitt", "Measuring cup", "Rolling pin",
    "Cutting board", "Kitchen timer", "Can opener", "Bottle cap", "Flashlight",
    "Toolbox", "Screwdriver", "Picture frame", "Wall clock", "Coat hanger",
    "Shoe rack", "Trash can", "Recycling bin", "Light switch", "Extension cord"
  ],

  Sports: [
    "Soccer ball", "Basketball hoop", "Baseball bat", "Tennis racket", "Golf club",
    "Hockey puck", "Football helmet", "Volleyball net", "Ping-pong", "Bowling ball",
    "Skateboard trick", "Ice skating", "Figure skating", "Ski jump", "Snowboard run",
    "Surfboard wave", "Lifeguard stand", "Boxing gloves", "Wrestling ring", "Track meet",
    "High jump", "Long jump", "Relay race", "Marathon runner", "Starting pistol",
    "Finish line", "Trophy case", "Gold medal", "Team captain", "Referee whistle",
    "Penalty kick", "Free throw", "Home run", "Grand slam", "Touchdown dance",
    "Field goal", "Bicycle race", "Mountain biking", "Rock climbing", "Jump rope",
    "Horse racing", "Polo match", "Gymnastics mat", "Balance beam", "Pommel horse",
    "Water polo", "Rowing team", "Fishing boat", "Archery target", "Darts game"
  ],

  Nature: [
    "Mountain peak", "River bend", "Ocean tide", "Sandy beach", "Rocky shore",
    "Coral reef", "Rainforest canopy", "Desert cactus", "Canyon wall", "Waterfall pool",
    "Pine forest", "Maple leaf", "Autumn colors", "Wildflower field", "Sunflower patch",
    "Mushroom cap", "Acorn shell", "Tree roots", "Ivy vine", "Clover patch",
    "Fresh snow", "Ice crystal", "Glacier cave", "Volcanic rock", "Lava flow",
    "Sand dune", "Tide pool", "Seaweed strand", "Driftwood log", "Pebble beach",
    "Bird nest", "Spider web", "Ant hill", "Beaver dam", "Owl feather",
    "Moonlight", "Starlight", "Rainbow arc", "Sunrise glow", "Sunset sky",
    "Northern lights", "Comet trail", "Meteor shower", "Full moon", "Shooting star",
    "Fog bank", "Morning dew", "Mossy stone", "Wild berries", "Tall grass"
  ],

  Jobs: [
    "Firefighter", "Mail carrier", "School teacher", "Bus driver", "Train conductor",
    "Police officer", "Dog walker", "Pet groomer", "Dentist office", "Heart surgeon",
    "Park ranger", "Movie director", "Stage actor", "News reporter", "Weather forecaster",
    "Line cook", "Pastry chef", "Food critic", "Taxi driver", "Flight attendant",
    "Air traffic", "Lifeguard", "Camp counselor", "Car mechanic", "Bike repair",
    "Hair stylist", "Fashion designer", "Photo journalist", "Book editor", "Librarian",
    "Museum guide", "Art teacher", "Dance instructor", "Yoga teacher", "Personal trainer",
    "Plumber", "Electrician", "Carpenter", "Brick layer", "Window cleaner",
    "Farmer", "Beekeeper", "Florist", "Mail sorter", "Cashier",
    "Store manager", "Ice cream", "Game developer", "Computer programmer", "Astronaut"
  ],

  Places: [
    "City park", "Town square", "Bus station", "Train station", "Airport terminal",
    "Grocery store", "Book store", "Toy store", "Pet store", "Coffee shop",
    "Ice rink", "Bowling alley", "Movie theater", "Concert hall", "Art gallery",
    "Science museum", "History museum", "Aquarium tunnel", "Zoo entrance", "Farm stand",
    "Campground", "National park", "Amusement park", "Water park", "Roller rink",
    "Bowling lane", "School library", "Lunch room", "Gymnasium floor", "Science lab",
    "Music room", "Art studio", "Fire station", "Police station", "Post office",
    "City hall", "Court room", "Doctor office", "Dental clinic", "Hair salon",
    "Beauty shop", "Restaurant kitchen", "Hotel lobby", "Swimming pool", "Tennis court",
    "Soccer field", "Baseball stadium", "Mountain cabin", "Beach house", "Tree house"
  ],

  Entertainment: [
    "Pop concert", "Rock band", "Jazz singer", "Drum solo", "Dance party",
    "Talent show", "Magic trick", "Card trick", "Puppet show", "Juggling act",
    "Stand-up comedy", "Silent movie", "Horror film", "Action movie", "Love story",
    "Cartoon character", "Movie star", "Stage fright", "Curtain call", "Opening night",
    "Broadway musical", "Disco ball", "Karaoke night", "Radio station", "Game show",
    "Talk show", "Weather channel", "News bulletin", "Video game", "Board game",
    "Puzzle piece", "Playing cards", "Comic book", "Graphic novel", "Mystery story",
    "Fairy tale", "Bedtime story", "Treasure hunt", "Escape room", "Haunted house",
    "Circus tent", "Clown nose", "Lion tamer", "Ferris wheel", "Bumper cars",
    "Roller coaster", "Prize booth", "Pinball machine", "Photo booth", "Costume party"
  ],

  Transport: [
    "School bus", "City bus", "Double decker", "Yellow taxi", "Race car",
    "Fire truck", "Ice cream truck", "Pickup truck", "Moving van", "Dump truck",
    "Tow truck", "Tractor trailer", "Motorcycle helmet", "Scooter ride", "Bicycle bell",
    "Train ticket", "Freight train", "Steam engine", "Subway train", "Cable car",
    "Sailboat mast", "Speedboat ride", "Rowboat oars", "Canoe paddle", "Kayak trip",
    "Cruise ship", "Cargo ship", "Lifeboat drill", "Airplane wing", "Paper airplane",
    "Hot air balloon", "Rocket ship", "Space shuttle", "Helicopter ride", "Parachute jump",
    "Chair lift", "Ski gondola", "Horse carriage", "Covered wagon", "Shopping cart",
    "Baby stroller", "Wheelbarrow", "Skateboard ramp", "Roller skates", "Inline skates",
    "Traffic light", "Crosswalk sign", "Parking meter", "Road trip", "Toll booth"
  ],

  Clothing: [
    "Baseball cap", "Winter coat", "Rain jacket", "Leather boots", "Wool socks",
    "Striped shirt", "Blue jeans", "Pajama pants", "Bathrobe belt", "Silk scarf",
    "Bow tie", "Necktie knot", "Sun hat", "Cowboy hat", "Party dress",
    "Wedding gown", "Tuxedo jacket", "Running shoes", "Hiking boots", "Flip flops",
    "Snow boots", "Rubber gloves", "Garden gloves", "Safety goggles", "Swimming trunks",
    "Bathing suit", "Life jacket", "Soccer uniform", "Team jersey", "Letter jacket",
    "Rain boots", "Umbrella handle", "Leather belt", "Buckle strap", "Gold necklace",
    "Silver bracelet", "Wristwatch band", "Earrings", "Hair ribbon", "Winter mittens",
    "Fingerless gloves", "Knee pads", "Elbow pads", "Apron strings", "Chef hat",
    "Graduation cap", "Crown jewels", "Feather boa", "Tightrope shoes", "Costume mask"
  ],

  School: [
    "Pencil case", "Spiral notebook", "Crayon box", "Glue stick", "Safety scissors",
    "Paper clip", "Rubber eraser", "Ruler edge", "Chalk board", "White board",
    "Desk chair", "School bell", "Report card", "Pop quiz", "Math problem",
    "Spelling test", "Book report", "Science project", "Art class", "Music lesson",
    "Field trip", "Bus ride", "Lunch tray", "Recess time", "Show and tell",
    "Class pet", "Teacher desk", "Hall pass", "School picture", "Yearbook photo",
    "Graduation gown", "Honor roll", "Study group", "Reading lamp", "Library card",
    "Dictionary page", "Atlas map", "Globe stand", "Book bag", "Gym uniform",
    "Locker door", "Water fountain", "School mascot", "Class clown", "Student council",
    "Pencil sharpener", "Index card", "Homework folder", "Science fair", "School play"
  ],

  Technology: [
    "Cell phone", "Smart watch", "Laptop computer", "Tablet screen", "Computer mouse",
    "Keyboard keys", "Touch screen", "Power button", "Phone charger", "Battery pack",
    "Headphones", "Ear buds", "Bluetooth speaker", "Camera lens", "Video camera",
    "Tripod stand", "Flash drive", "Memory card", "Hard drive", "Wi-Fi signal",
    "Password reset", "Email inbox", "Text message", "Video call", "Voice mail",
    "Search engine", "Web browser", "Social media", "News feed", "Online shopping",
    "Robot arm", "Remote control", "Game controller", "Virtual reality", "Laser printer",
    "Paper jam", "Ink cartridge", "Copy machine", "Smart speaker", "Home screen",
    "Screen saver", "Loading screen", "Error message", "Software update", "QR code",
    "Digital clock", "Security camera", "Satellite dish", "Electric scooter", "Solar panel"
  ],

  Weather: [
    "Rain shower", "Thunder storm", "Lightning bolt", "Snow flurry", "Blizzard warning",
    "Hail storm", "Freezing rain", "Heavy fog", "Morning mist", "Heat wave",
    "Cold snap", "Wind chill", "Gusty wind", "Breezy day", "Dust storm",
    "Sand storm", "Tornado watch", "Tornado warning", "Hurricane season", "Storm cloud",
    "Rain cloud", "Cloudy sky", "Clear skies", "Blue skies", "Overcast morning",
    "Sunny day", "Hot sunshine", "Winter sun", "Summer rain", "Spring shower",
    "Autumn breeze", "Rainbow colors", "Double rainbow", "Snow angel", "Snow drift",
    "Icicle drops", "Frosty window", "Frozen pond", "Muddy puddle", "Wet pavement",
    "Thunder clap", "Rain boots", "Weather vane", "Wind sock", "Rain gauge",
    "Barometer reading", "Cloud cover", "Dew point", "Sun shower", "Weather forecast"
  ]
};


  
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
