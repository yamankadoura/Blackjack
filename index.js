// Initialize empty player object
const player = {
    name: "",
    chips: 0 
};

let cards = [];
let sum = 0;
let hasBlackJack = false;
let isAlive = false;
let message = "";

// Element references
const messageEl = document.getElementById("message-el");
const sumEl = document.getElementById("sum-el");
const cardsEl = document.getElementById("cards-el");
const playerEl = document.getElementById("player-el");

// Setup references
const setupSection = document.getElementById("setup-section");
const gameSection = document.getElementById("game-section");
const nameInput = document.getElementById("player-name-input");
const chipsInput = document.getElementById("player-chips-input");

// Function to handle player setup
function setupPlayer() {
    const enteredName = nameInput.value.trim();
    const enteredChips = parseInt(chipsInput.value);

    // Basic validation 
    if (enteredName === "" || isNaN(enteredChips) || enteredChips <= 0) {
        alert("Please enter a valid name and starting chip amount!");
        return;
    }

    // Assign inputs to player object
    player.name = enteredName;
    player.chips = enteredChips;
    
    playerEl.textContent = `${player.name}: $${player.chips}`;
    
    setupSection.style.display = "none";
    gameSection.style.display = "block";
}

function getRandomCard() {
    let randomNumber = Math.floor(Math.random() * 13) + 1;
    if (randomNumber > 10) {
        return 10;
    } else if (randomNumber === 1) {
        return 11;
    } else {
        return randomNumber;
    }
}

function startGame() {
    isAlive = true;
    hasBlackJack = false;
    let firstCard = getRandomCard();
    let secondCard = getRandomCard();
    cards = [firstCard, secondCard];
    sum = firstCard + secondCard;
    renderGame();
}

function renderGame() {
    cardsEl.textContent = "Cards: ";
    for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " ";
    }
    
    sumEl.textContent = "Sum: " + sum;
    
    if (sum <= 20) {
        message = "Do you want to draw a new card?";
    } else if (sum === 21) {
        message = "You've got Blackjack!";
        hasBlackJack = true;
    } else {
        message = "You're out of the game!";
        isAlive = false;
    }
    messageEl.textContent = message;
}

function newCard() {
    if (isAlive === true && hasBlackJack === false) {
        let card = getRandomCard();
        sum += card;
        cards.push(card);
        renderGame();        
    }
}