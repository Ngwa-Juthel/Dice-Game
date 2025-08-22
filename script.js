// Cache DOM elements
const dice1 = document.getElementById("dice1");
const dice2 = document.getElementById("dice2");
const resultHeading = document.getElementById("result");

function showDiceFace(diceContainer, faceNumber) {
  // Hide all faces
  const faces = diceContainer.querySelectorAll(".dice-face");
  faces.forEach((face) => face.classList.remove("active"));

  // Show the selected face (faceNumber - 1 because array is 0-indexed)
  faces[faceNumber - 1].classList.add("active");
}

function initializeDice() {
  // Show initial placeholder faces or blank dice
  // Option 1: Show question mark dice (if you have them)
  // showDiceFace(dice1, 1); // or whatever placeholder you want
  // showDiceFace(dice2, 1);
  
  // Option 2: Hide all faces initially (recommended)
  const allFaces = document.querySelectorAll(".dice-face");
  allFaces.forEach(face => face.classList.remove("active"));
  
  // Set initial message
  resultHeading.textContent = "🎲 Click 'Roll Dice' to Start! 🎲";
}

function rollDice() {
  // Add rolling animation
  dice1.classList.add("dice-rolling");
  dice2.classList.add("dice-rolling");

  // Generate random numbers
  const roll1 = Math.floor(Math.random() * 6) + 1;
  const roll2 = Math.floor(Math.random() * 6) + 1;

  // Small delay for animation effect
  setTimeout(() => {
    // Show the rolled faces
    showDiceFace(dice1, roll1);
    showDiceFace(dice2, roll2);

    // Remove animation class
    dice1.classList.remove("dice-rolling");
    dice2.classList.remove("dice-rolling");

    // Determine winner and update heading
    if (roll1 === roll2) {
      resultHeading.textContent = "🤝 Draw!";
    } else if (roll1 > roll2) {
      resultHeading.textContent = "🚩 Player 1 Wins!";
    } else {
      resultHeading.textContent = "Player 2 Wins! 🚩";
    }
  }, 300);
}

// Initialize game when DOM is loaded (but don't auto-roll)
document.addEventListener("DOMContentLoaded", () => {
  initializeDice();
});