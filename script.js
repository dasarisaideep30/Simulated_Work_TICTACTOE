const choices = ['rock', 'paper', 'scissors'];
const playerScoreEl = document.getElementById('player-score');
const computerScoreEl = document.getElementById('computer-score');
const resultEl = document.getElementById('result');
const buttons = document.querySelectorAll('.choice');

const clickSound = document.getElementById('click-sound');
const winSound = document.getElementById('win-sound');
const loseSound = document.getElementById('lose-sound');

let playerScore = 0;
let computerScore = 0;

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    clickSound.currentTime = 0;
    clickSound.play();
    const playerChoice = btn.dataset.choice;
    playRound(playerChoice);
  });
});

function playRound(playerChoice) {
  const computerChoice = choices[Math.floor(Math.random() * 3)];
  let result = '';
  let resultClass = '';

  if (playerChoice === computerChoice) {
    result = `Draw! Both chose ${playerChoice}`;
    resultClass = 'draw';
  } else if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
  ) {
    result = `You Win! ${playerChoice} beats ${computerChoice}`;
    resultClass = 'win';
    playerScore++;
    winSound.currentTime = 0;
    winSound.play();
  } else {
    result = `You Lose! ${computerChoice} beats ${playerChoice}`;
    resultClass = 'lose';
    computerScore++;
    loseSound.currentTime = 0;
    loseSound.play();
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  resultEl.textContent = result;
  resultEl.className = '';
  setTimeout(() => {
    resultEl.className = resultClass;
  }, 10);
}