'use strict';

const player0Score = document.getElementById('score--0');
const player1Score = document.getElementById('score--1');
const current0Score = document.getElementById('current--0');
const current1Score = document.getElementById('current--1');
const player0 = document.querySelector('.player--0');
const player1 = document.querySelector('.player--1');
const dice = document.querySelector('.dice');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const btnNew = document.querySelector('.btn--new');
const winSound = new Audio('./sounds/win sound.wav');

let currentScore, scores, activePlayer;

// switch player function
const switchPlayer = function () {
  currentScore = 0;
  document.getElementById(`current--${activePlayer}`).textContent =
    currentScore;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0.classList.toggle('player--active');
  player1.classList.toggle('player--active');
};

// starting function
const init = function () {
  player0Score.textContent = 0;
  player1Score.textContent = 0;
  current0Score.textContent = 0;
  current1Score.textContent = 0;
  currentScore = 0;
  scores = [0, 0];
  activePlayer = 0;
  btnRoll.disabled = false;
  btnHold.disabled = false;
  dice.classList.add('hidden');
  player0.classList.remove('player--winner');
  player1.classList.remove('player--winner');
  player0.classList.add('player--active');
  player1.classList.remove('player--active');
};

init();

// when ROLL DICE btn is clicked
btnRoll.addEventListener('click', function () {
  dice.classList.remove('hidden');
  const diceNumber = Math.trunc(Math.random() * 6) + 1;
  dice.src = `dice-${diceNumber}.png`;
  if (diceNumber !== 1) {
    // display score
    currentScore += diceNumber;
    document.getElementById(`current--${activePlayer}`).textContent =
      currentScore;
  } else {
    // switch player
    switchPlayer();
    console.log(`activePlayer is : ${activePlayer}`);
  }
});

// when HOLD btn is clicked
btnHold.addEventListener('click', function () {
  scores[activePlayer] += currentScore;
  console.log(scores);

  document.getElementById(`score--${activePlayer}`).textContent =
    scores[activePlayer];

  if (scores[activePlayer] < 100) {
    switchPlayer();
  } else {
    console.log('end game');
    document
      .querySelector(`.player--${activePlayer}`)
      .classList.add('player--winner');
    winSound.play();
    btnRoll.disabled = true;
    btnHold.disabled = true;
  }
});

// when NEW GAME btn is clicked
btnNew.addEventListener('click', init);
