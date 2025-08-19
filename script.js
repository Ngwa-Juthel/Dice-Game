const diceImages = {
    1: "./images/dice1.png",
    2: "./images/dice2.png",
    3: "./images/dice3.png",
    4: "./images/dice4.png",
    5: "./images/dice5.png",
    6: "./images/dice6.png"
}

const randomIndex1 = Math.floor(Math.random() * 6) + 1;
const randomIndex2 = Math.floor(Math.random() * 6) + 1;

const selectedImage1 = diceImages[randomIndex1];
const selectedImage2 = diceImages[randomIndex2];

const chosenImage1 = document.querySelector(".img1");
chosenImage1.setAttribute("src", selectedImage1);

const chosenImage2 = document.querySelector(".img2");
chosenImage2.setAttribute("src", selectedImage2);

if (randomIndex1 === randomIndex2) {
    document.querySelector("h1").innerHTML = "Draw!";
} else if (randomIndex1 > randomIndex2) {
    document.querySelector("h1").innerHTML = "🚩Player 1 Wins!";
} else {
    document.querySelector("h1").innerHTML = "Player 2 Wins!🚩";
}