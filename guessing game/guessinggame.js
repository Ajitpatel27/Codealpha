const guessInput = document.getElementById('guessInput');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');
const messageEl = document.getElementById('message');
const resultBoxEl = document.getElementById('result');
const resultTextEl = document.getElementById('resultText');
const attemptsEl = document.getElementById('attempts');
const rangeEl = document.getElementById('range');

let targetNumber;
let attempts;
let gameOver;

function startGame() {
  targetNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  gameOver = false;

  guessInput.value = '';
  guessInput.disabled = false;
  submitBtn.disabled = false;
  messageEl.textContent = 'Take your first guess!';
  messageEl.className = 'message';
  resultBoxEl.className = 'result-box';
  resultTextEl.textContent = 'Waiting for your first guess...';
  attemptsEl.textContent = '0';
  rangeEl.textContent = '1 - 100';
  guessInput.focus();
}

function checkGuess() {
  if (gameOver) return;

  const guess = Number(guessInput.value);

  if (!guess || guess < 1 || guess > 100) {
    messageEl.textContent = 'Please enter a number from 1 to 100.';
    messageEl.className = 'message warning';
    resultBoxEl.className = 'result-box error';
    resultTextEl.textContent = 'Please enter a valid number between 1 and 100.';
    return;
  }

  attempts += 1;
  attemptsEl.textContent = attempts;

  if (guess === targetNumber) {
    messageEl.textContent = `Correct! ${targetNumber} was the number.`;
    messageEl.className = 'message success';
    resultBoxEl.className = 'result-box success';
    resultTextEl.textContent = `✅ Correct! You guessed the number ${targetNumber}.`;
    gameOver = true;
    guessInput.disabled = true;
    submitBtn.disabled = true;
    return;
  }

  if (attempts >= 7) {
    messageEl.textContent = `Out of tries! The number was ${targetNumber}.`;
    messageEl.className = 'message error';
    resultBoxEl.className = 'result-box error';
    resultTextEl.textContent = `❌ Out of tries. The correct number was ${targetNumber}.`;
    gameOver = true;
    guessInput.disabled = true;
    submitBtn.disabled = true;
    return;
  }

  if (guess < targetNumber) {
    messageEl.textContent = 'Too low! Try a higher number.';
    messageEl.className = 'message warning';
    resultBoxEl.className = 'result-box';
    resultTextEl.textContent = 'Not correct yet. Try a higher number.';
    rangeEl.textContent = `${guess + 1} - 100`;
  } else {
    messageEl.textContent = 'Too high! Try a lower number.';
    messageEl.className = 'message warning';
    resultBoxEl.className = 'result-box';
    resultTextEl.textContent = 'Not correct yet. Try a lower number.';
    rangeEl.textContent = `1 - ${guess - 1}`;
  }
}

submitBtn.addEventListener('click', checkGuess);
resetBtn.addEventListener('click', startGame);

guessInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    checkGuess();
  }
});

startGame();
