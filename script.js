
const guessInput = document.getElementById("guessInput");
const checkBtn = document.getElementById("checkBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");
const playAgainBtn = document.getElementById("playAgainBtn");

let targetNumber;
let attempts = 0;

// Generate a random number between 1 and 100
function startGame() {
    targetNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    attemptsText.textContent = attempts;
    message.textContent = "Start guessing!";
    guessInput.value = "";
    guessInput.disabled = false;
    checkBtn.disabled = false;
    playAgainBtn.style.display = "none";
}

// Check the user's guess
function checkGuess() {
    const guess = Number(guessInput.value);

    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        message.textContent = "Enter a valid number from 1 to 100!";
        return;
    }

    attempts++;
    attemptsText.textContent = attempts;

    if (guess === targetNumber) {
        message.textContent =
            "🎉 Correct! You guessed the number in " + attempts + " attempts!";
        guessInput.disabled = true;
        checkBtn.disabled = true;
        playAgainBtn.style.display = "inline-block";
    } else if (guess < targetNumber) {
        message.textContent = "Too low! Try a higher number.";
    } else {
        message.textContent = "Too high! Try a lower number.";
    }

    guessInput.value = "";
    guessInput.focus();
}

// Button events
checkBtn.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        checkGuess();
    }
});

// Start a new game
playAgainBtn.addEventListener("click", startGame);

// Initialize the game
startGame();
