const buttons = document.querySelectorAll('.button');
const body = document.querySelector("body");

buttons.forEach(function (button) {
  console.log(button);

  button.addEventListener('click', function (e) {
    console.log(e);
    console.log(e.target);

    if (e.target.id == 'grey') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == 'white') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == 'blue') {
      body.style.backgroundColor = e.target.id;
    }
    if (e.target.id == 'yellow') {
      body.style.backgroundColor = e.target.id;
    }
  });
});



const form = document.querySelector('form');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const heightInput = document.querySelector('#height');
  const weightInput = document.querySelector('#weight');
  const resultsDiv = document.querySelector('.results');

  const height = parseFloat(heightInput.value);
  const weight = parseFloat(weightInput.value);

  if (isNaN(height) || height <= 0) {
    resultsDiv.innerHTML = "Please provide a valid height.";
    return;
  }
  if (isNaN(weight) || weight <= 0) {
    resultsDiv.innerHTML = "Please provide a valid weight.";
    return;
  }

  const bmi = (weight / ((height * height) / 10000)).toFixed(2);

  let bmiCategory = '';
  if (bmi < 18.6) {
    bmiCategory = 'Under Weight';
  } else if (bmi >= 18.6 && bmi <= 24.9) {
    bmiCategory = 'Normal Range';
  } else {
    bmiCategory = 'Overweight';
  }
  
  resultsDiv.innerHTML = `
    <h2>Your BMI is: ${bmi}</h2>
    <div class="bmi-category">
      <p>You are: ${bmiCategory}</p>
    </div>
  `;
});


function updateClock() {
      let now = new Date();

    
      let hours = now.getHours();
      let minutes = now.getMinutes();
      let seconds = now.getSeconds();
      let ampm = hours >= 12 ? "PM" : "AM";

      hours = hours % 12;
      hours = hours ? hours : 12; 

      hours = hours < 10 ? "0" + hours : hours;
      minutes = minutes < 10 ? "0" + minutes : minutes;
      seconds = seconds < 10 ? "0" + seconds : seconds;

      document.getElementById("clock").innerText = 
        `${hours}:${minutes}:${seconds} ${ampm}`;

      // Date
      const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

      let dayName = days[now.getDay()];
      let monthName = months[now.getMonth()];
      let day = now.getDate();
      let year = now.getFullYear();

      document.getElementById("date").innerText = 
        `${dayName}, ${day} ${monthName} ${year}`;
    }

    setInterval(updateClock, 1000);
    updateClock();







let randomNumber = parseInt(Math.random() * 100 + 1);
let prevGuesses = [];
let numGuesses = 1;
let playGame = true;

const submit = document.querySelector('.guessSubmit'); 
const userInput = document.querySelector('#guessField');
const guessSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const lowOrHi = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

const p = document.createElement('p');

if (playGame) {
  submit.addEventListener('click', function(e) {
    e.preventDefault();
    const guess = parseInt(userInput.value);
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert("Please enter a valid number");
  } else if (guess < 1) {
    alert("Please enter a number more than 1");
  } else if (guess > 100) {
    alert("Please enter a number less than 100");
  } else {
    prevGuesses.push(guess);
    if (numGuesses === 11) {
      displayGuess(guess);
      displayMessage(`Game Over! Random number was ${randomNumber}`);
      endGame();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}

function checkGuess(guess) {
  if (guess === randomNumber) {
    displayMessage("🎉 You got it right!");
    endGame();
  } else if (guess < randomNumber) {
    displayMessage("📉 TOO low!");
  } else if (guess > randomNumber) {
    displayMessage("📈 TOO High!");
  }
}

function displayGuess(guess) {
  userInput.value = '';
  guessSlot.innerHTML += `${guess} `;
  numGuesses++;
  remaining.innerHTML = `${11 - numGuesses}`;
}

function displayMessage(message) {
  lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

function endGame() {
  userInput.value = '';
  userInput.setAttribute('disabled', '');
  submit.setAttribute('disabled', '');
  p.classList.add('button');
  p.innerHTML = `<h2 id="newGame">Start New Game</h2>`;
  startOver.appendChild(p);
  playGame = false;
  newGame();
}

function newGame() {
  const newGameButton = document.querySelector('#newGame');
  newGameButton.addEventListener('click', function() {
    randomNumber = parseInt(Math.random() * 100 + 1);
    prevGuesses = [];
    numGuesses = 1;
    guessSlot.innerHTML = '';
    remaining.innerHTML = `${11 - numGuesses}`;
    userInput.removeAttribute('disabled');
    submit.removeAttribute('disabled');
    startOver.removeChild(p);
    playGame = true;
  });
}
