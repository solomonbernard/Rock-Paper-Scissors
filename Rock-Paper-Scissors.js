let result = '';
let score = JSON.parse(localStorage.getItem('score')) || {
  Win: 0,
  Lose: 0,
  Tie: 0
};

document.querySelector('.rockbutton').addEventListener('click', () => {
  playGame('Rock');
});

document.querySelector('.paperbutton').addEventListener('click', () => {
  playGame('Paper');
});

document.querySelector('.scissorsbutton').addEventListener('click', () => {
  playGame('Scissors');
});

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'r') {
    playGame('Rock');
  } else if (event.key === 'p') {
    playGame('Paper');
  } else if (event.key === 's') {
    playGame('Scissors');
  } else if (event.key === 'Enter') {
    resetScore();
  }
});

let isautoplaying = false;
let intervalID;

function autoplay() {
  const autoPlayButton = document.querySelector('.autoplaybutton');

  if (!isautoplaying) {
    intervalID = setInterval(() => {
      const playerMove = CurrentComputerMove();
      playGame(playerMove);
    }, 1000);
    isautoplaying = true;
    autoPlayButton.textContent = 'Stop Auto play';
    autoPlayButton.classList.add('active');
  } else {
    clearInterval(intervalID);
    isautoplaying = false;
    autoPlayButton.textContent = 'Auto Play';
    autoPlayButton.classList.remove('active');
  }
}

function CurrentComputerMove() {
  const random = Math.random();
  if (random < 1 / 3) {
    return 'Rock';
  } else if (random < 2 / 3) {
    return 'Paper';
  } else {
    return 'Scissors';
  }
}

function playGame(playerMove) {
  const computerMove = CurrentComputerMove();

  if (playerMove === computerMove) {
    result = `It's a TIE`;
  } else if (
    (playerMove === 'Rock' && computerMove === 'Scissors') ||
    (playerMove === 'Paper' && computerMove === 'Rock') ||
    (playerMove === 'Scissors' && computerMove === 'Paper')
  ) {
    result = 'You have WON';
  } else {
    result = 'You have LOST';
  }

  if (result === 'You have WON') {
    score.Win++;
  } else if (result === 'You have LOST') {
    score.Lose++;
  } else {
    score.Tie++;
  }

  localStorage.setItem('score', JSON.stringify(score));
  displayScore();
  currentresult(result);
  bothmoves(computerMove, playerMove);
  animateResult();
}

function currentresult(result) {
  const resultElement = document.querySelector('.js-currentresult');
  resultElement.textContent = result;
  resultElement.classList.remove('result-animate');
  void resultElement.offsetWidth;
  resultElement.classList.add('result-animate');
}

function bothmoves(computerMove, playerMove) {
  const movesText = document.querySelector('.js-bothmoves');
  movesText.style.display = 'flex';
  movesText.classList.remove('glow-fade');
  void movesText.offsetWidth;

  movesText.innerHTML = `
    <div class="move-wrapper">
      <span class="label">You</span>
      <img src="Assets/${playerMove}.png" class="move-img fancy-move">
      <img src="Assets/${computerMove}.png" class="move-img fancy-move">
      <span class="label">Computer</span>
    </div>
  `;

  movesText.classList.add('glow-fade');
}

function displayScore() {
  document.querySelector('.js-score').innerHTML =
    `Wins: ${score.Win}   Losses: ${score.Lose}   Ties: ${score.Tie}`;
}

function resetScore() {
  score = { Win: 0, Lose: 0, Tie: 0 };
  localStorage.removeItem('score');
  displayScore();
  document.querySelector('.js-currentresult').innerHTML = '';
  const bothMoves = document.querySelector('.js-bothmoves');
  bothMoves.innerHTML = '';
  bothMoves.style.display = 'none';

  if (isautoplaying) {
    clearInterval(intervalID);
    isautoplaying = false;
    const autoPlayButton = document.querySelector('.autoplaybutton');
    autoPlayButton.textContent = 'Auto Play';
    autoPlayButton.classList.remove('active');
  }
}

displayScore();
