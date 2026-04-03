const gameBoard = document.getElementById("gameBoard");
const progressBar = document.getElementById("progressBar");
if (!gameBoard || !progressBar) {
    throw new Error("HTML elements not found");
}
let firstCard = null;
let secondCard = null;
let lockBoard = false;
let matchedPairs = 0;
// AUDIO
const fulltrack = new Audio("assets/audio/fulltrack.mp3");
const flipSound = new Audio("assets/audio/flip.mp3");
const clapingSound = new Audio("assets/audio/good.mp3");
const yeeSound = new Audio("assets/audio/fail.mp3");
const game_overSound = new Audio("assets/audio/game-over.mp3");
fulltrack.loop = true;
document.addEventListener("click", () => {
    fulltrack.play();
}, { once: true });
// CREATE CARDS
let cards = [];
for (let i = 1; i <= 10; i++) {
    cards.push(i);
    cards.push(i);
}
// shuffle
cards.sort(() => Math.random() - 0.5);
// card cretion
let displayNumber = 1;
cards.forEach((value) => {
    const card = document.createElement("div");
    card.classList.add("memory-card");
    card.dataset.value = value.toString();
    card.innerHTML = ` <div class="card-inner">
            <div class="card-front">
                <img src="assets/images/${value}.jpg" /> 
            </div>
            <div class="card-back">
                <img src="assets/images/back.jpg" />      
                <span class="card-number">${displayNumber}</span> 
            </div>
        </div> `;
    displayNumber++; // increment for next card
    card.addEventListener("click", handleCardClick);
    gameBoard.appendChild(card);
});
// GAME LOGIC
function handleCardClick() {
    if (lockBoard)
        return;
    if (this === firstCard)
        return;
    if (this.classList.contains("matched"))
        return;
    flipSound.currentTime = 0;
    flipSound.play();
    this.classList.add("flipped");
    if (!firstCard) {
        firstCard = this;
        return;
    }
    secondCard = this;
    lockBoard = true;
    checkMatch();
}
function checkMatch() {
    if (!firstCard || !secondCard)
        return;
    const isMatch = firstCard.dataset.value === secondCard.dataset.value;
    if (isMatch) {
        clapingSound.play();
        matchedPairs++;
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        updateProgress();
        resetTurn();
    }
    else {
        yeeSound.play();
        setTimeout(() => {
            firstCard === null || firstCard === void 0 ? void 0 : firstCard.classList.remove("flipped");
            secondCard === null || secondCard === void 0 ? void 0 : secondCard.classList.remove("flipped");
            resetTurn();
        }, 1000);
    }
}
function resetTurn() {
    firstCard = null;
    secondCard = null;
    lockBoard = false;
}
function updateProgress() {
    const progress = (matchedPairs / 10) * 100;
    progressBar.style.width = progress + "%";
    if (matchedPairs === 10) {
        setTimeout(() => {
            fulltrack.pause();
            game_overSound.currentTime = 0;
            game_overSound.play();
        }, 500);
    }
}
//export {};
//# sourceMappingURL=pr.js.map