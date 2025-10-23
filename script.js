// Getting elements from HTML
const restart = document.getElementById("btn");
const allCards = document.querySelectorAll(".memory-card");

let hasFlippedCard = false;
let firstCard, secondCard;
let lockBoard = false;
let matchedCount = 0; // keep track of matched pairs

// Function to flip card
function cardflip() {
  if (lockBoard) return; // Prevent more than 2 flips
  if (this === firstCard) return; // Prevent double-clicking the same card

  this.classList.add("flip");

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  hasFlippedCard = false;
  secondCard = this;

  checkForMatch();
}

// Check if two cards match
function checkForMatch() {
  let isMatch = firstCard.dataset.name === secondCard.dataset.name;
  isMatch ? disableCards() : unflipCards();
}

// When cards match
function disableCards() {
  firstCard.removeEventListener("click", cardflip);
  secondCard.removeEventListener("click", cardflip);

  matchedCount++;
  if (matchedCount === allCards.length / 2) {
    setTimeout(() => {
      alert("🎉 Congratulations! You won the game! 🏆");
    }, 500);
  }

  resetBoard();
}

// When cards don't match
function unflipCards() {
  lockBoard = true;

  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 1000);
}

// Reset variables
function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

// Shuffle cards
(function shuffle() {
  allCards.forEach((card) => {
    let randomPos = Math.floor(Math.random() * 16);
    card.style.order = randomPos;
  });
})();

// Restart button
restart.addEventListener("click", () => {
  allCards.forEach((card) => {
    card.classList.remove("flip");
    card.addEventListener("click", cardflip);
  });
  matchedCount = 0;
  resetBoard();

  setTimeout(() => {
    (function shuffle() {
      allCards.forEach((card) => {
        let randomPos = Math.floor(Math.random() * 16);
        card.style.order = randomPos;
      });
    })();
  }, 500);
});

// Add event listeners
allCards.forEach((card) => card.addEventListener("click", cardflip));
