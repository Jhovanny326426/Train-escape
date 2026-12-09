/* =========================================
   BACKGROUND CROWD SOUND
========================================= */

const crowdSound = document.getElementById("crowdSound");
const volumeButton = document.getElementById("volumeButton");

crowdSound.volume = 0.3;

// ENABLE BACKGROUND SOUND
function enableSound() {
  crowdSound.play().catch(console.error);
  document.getElementById("soundModal").style.display = "none";
}

// DISABLE BACKGROUND SOUND
function disableSound() {
  crowdSound.pause();
  document.getElementById("soundModal").style.display = "none";
}

// UPDATE VOLUME BUTTON
crowdSound.addEventListener("play", () => {
  volumeButton.textContent = "🔊";
});

crowdSound.addEventListener("pause", () => {
  volumeButton.textContent = "🔇";
});

// TOGGLE BACKGROUND SOUND
function toggleSound() {
  if (crowdSound.paused) {
    enableSound();
  } else {
    disableSound();
  }
}

/* =========================================
   MODAL 1: TRAIN
========================================= */

function showModal() {
  document.getElementById("myModal").style.display = "flex";
  document.getElementById("t1").src = "images/text/text2.png";
  document.querySelector(".rock img").onclick = changeImage;
  document.getElementById("n1").classList.add("p");
}

/* =========================================
   MODAL 2: CIRCUIT PUZZLE
========================================= */

function showModal2() {
  document.getElementById("myModal2").style.display = "flex";
  document.getElementById("i1").style.display = "none";
}

/* =========================================
   CLOSE MODALS
========================================= */

function hideModal() {
  document.getElementById("myModal").style.display = "none";
}

function hideModal2() {
  document.getElementById("myModal2").style.display = "none";
}

/* =========================================
   ROCK AND PANEL
========================================= */

function changeImage() {
  document.getElementById("n1").style.display = "none";

  document.getElementById("i1").innerHTML =
    '<img class="full" src="images/main page/rock.png">';

  document.getElementById("n2").classList.add("r");

  document.getElementById("t2").src = "images/text/text5.png";
  document.getElementById("t1").src = "images/text/text3.png";

  document.querySelector(".panel").onclick = showModal2;
}

/* =========================================
   OPEN NEW TAB AND STOP CROWD SOUND
========================================= */

function openNewTab() {
  disableSound();
  window.open("https://jy5j3s.csb.app/", "_blank");
}

/* =========================================
   WIRE MATCH SOUND
========================================= */

const matchSound = new Audio("images/modal2/wires/electric.mp3");
matchSound.preload = "auto";

function playMatchSound() {
  matchSound.currentTime = 0;
  matchSound.play().catch(console.error);
}

/* =========================================
   WIRE IMAGE ARRAYS
   ONLY COLUMNS 2 AND 3
========================================= */

let wire5Images = [
  "redwire.png",
  "bluewire.png",
  "greenwire.png",
  "blackwire.png",
];

let wire6Images = [
  "blackwire.png",
  "greenwire.png",
  "redwire.png",
  "bluewire.png",
];

let wire7Images = [
  "bluewire.png",
  "redwire.png",
  "blackwire.png",
  "greenwire.png",
];

let wire8Images = [
  "greenwire.png",
  "blackwire.png",
  "bluewire.png",
  "redwire.png",
];

let wire9Images = [
  "greenwirem.png",
  "bluewirem.png",
  "blackwirem.png",
  "redwirem.png",
];

let wire10Images = [
  "blackwirem.png",
  "redwirem.png",
  "greenwirem.png",
  "bluewirem.png",
];

let wire11Images = [
  "redwirem.png",
  "greenwirem.png",
  "bluewirem.png",
  "blackwirem.png",
];

let wire12Images = [
  "bluewirem.png",
  "blackwirem.png",
  "redwirem.png",
  "greenwirem.png",
];

/* =========================================
   WIRE TARGETS
========================================= */

let wireTargets = [
  "bluewirem.png",
  "greenwirem.png",
  "redwirem.png",
  "blackwirem.png",
  "redwire.png",
  "blackwire.png",
  "bluewire.png",
  "greenwire.png",
  "greenwirem.png",
  "blackwirem.png",
  "redwirem.png",
  "bluewirem.png",
  "bluewire.png",
  "redwire.png",
  "greenwire.png",
  "blackwire.png",
];

/* =========================================
   WIRE POSITIONS
   ONLY COLUMNS 2 AND 3
========================================= */

let wirePositions = [0, 0, 0, 0, 0, 0, 0, 0];

/* =========================================
   STARTING LOCKS
========================================= */

for (let i = 1; i <= 4; i++) {
  document.getElementById("w" + i).style.pointerEvents = "none";
  document.getElementById("w" + i).onclick = null;
}

for (let i = 13; i <= 16; i++) {
  document.getElementById("w" + i).style.pointerEvents = "none";
  document.getElementById("w" + i).onclick = null;
}

/* =========================================
   CHANGE WIRE
========================================= */

function changeWire(number) {
  if (number < 5 || number > 12) {
    return;
  }

  let wire = document.getElementById("w" + number);

  if (wire.style.pointerEvents === "none") {
    return;
  }

  let images = [
    wire5Images,
    wire6Images,
    wire7Images,
    wire8Images,
    wire9Images,
    wire10Images,
    wire11Images,
    wire12Images,
  ];

  let currentArray = images[number - 5];

  wirePositions[number - 5] =
    (wirePositions[number - 5] + 1) % currentArray.length;

  wire.src = "images/modal2/wires/" + currentArray[wirePositions[number - 5]];

  // PLAY SOUND WHEN INDIVIDUAL WIRE MATCHES
  if (wire.src.split("/").pop() === wireTargets[number - 1]) {
    playMatchSound();
  }

  // CHECK COLUMN 2
  if (number >= 5 && number <= 8) {
    let column2Correct = true;

    for (let i = 5; i <= 8; i++) {
      let currentWire = document.getElementById("w" + i);

      if (currentWire.src.split("/").pop() !== wireTargets[i - 1]) {
        column2Correct = false;
      }
    }

    if (column2Correct) {
      for (let i = 5; i <= 8; i++) {
        document.getElementById("w" + i).style.pointerEvents = "none";
      }
    }
  }

  // CHECK COLUMN 3
  if (number >= 9 && number <= 12) {
    let column3Correct = true;

    for (let i = 9; i <= 12; i++) {
      let currentWire = document.getElementById("w" + i);

      if (currentWire.src.split("/").pop() !== wireTargets[i - 1]) {
        column3Correct = false;
      }
    }

    if (column3Correct) {
      for (let i = 9; i <= 12; i++) {
        document.getElementById("w" + i).style.pointerEvents = "none";
      }
    }
  }

  openDoor();
}

/* =========================================
   INDIVIDUAL WIRE FUNCTIONS
   ONLY COLUMNS 2 AND 3
========================================= */

function changeWire5() {
  changeWire(5);
}

function changeWire6() {
  changeWire(6);
}

function changeWire7() {
  changeWire(7);
}

function changeWire8() {
  changeWire(8);
}

function changeWire9() {
  changeWire(9);
}

function changeWire10() {
  changeWire(10);
}

function changeWire11() {
  changeWire(11);
}

function changeWire12() {
  changeWire(12);
}

/* =========================================
   COMPLETE CIRCUIT
========================================= */

function openDoor() {
  // CHECK ALL 16 WIRES
  for (let i = 1; i <= 16; i++) {
    let wire = document.getElementById("w" + i);

    if (wire.src.split("/").pop() !== wireTargets[i - 1]) {
      return;
    }
  }

  // REMOVE ALL WIRES
  for (let i = 1; i <= 16; i++) {
    document.getElementById("w" + i).parentElement.remove();
  }

  // CHANGE CIRCUIT BACKGROUND
  document.getElementById("circuit").src = "images/modal2/completed.png";

  // REMOVE TEXT 3
  document.getElementById("t3").remove();

  // CHANGE TEXT 4 TO TEXT 8
  document.getElementById("t4").src = "images/text/text8.png";

  // CHANGE TEXT 2 CSS
  document.getElementById("t2").parentElement.classList.remove("text2");
  document.getElementById("t2").parentElement.classList.add("text5");

  // CHANGE TEXT 2 TO TEXT 9
  document.getElementById("t2").src = "images/text/text9.png";

  // CHANGE PANEL INTO TRAIN DOOR
  document.getElementById("n2").classList.remove("panel");
  document.getElementById("n2").classList.remove("r");
  document.getElementById("n2").classList.add("traindoor");
  document.getElementById("n2").classList.add("p");

  // CHANGE CLICK FUNCTION TO OPEN NEW TAB
  document.getElementById("n2").onclick = openNewTab;

  // CHANGE TRAIN DOOR IMAGE
  document.getElementById("b").src = "images/modal1/traindooropen.png";
}
