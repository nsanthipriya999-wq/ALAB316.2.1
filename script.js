const grid = document.getElementById("grid-container");  //element

//creating grid for 100 numbers.
for (let i = 1; i <= 100; i++) {
    const div = document.createElement("div");
    div.classList.add('cell');
    div.textContent = i;
    grid.appendChild(div);
}

//Random number generator
const answer = Math.floor(Math.random() * 100) + 1;

//Maximum no of guesses allowed.

let chances = 10;

const cells = document.querySelectorAll('.cell')

setTimeout(startGame, 500)

function startGame() {
    if (chances === 0) {
        for (let cell of cells) {

            let cellNo = Number(cell.textContent)

            if (cellNo === answer) {
                cell.style.backgroundColor = 'green';
            }
        }
        alert(`Game Over and the answer was ${answer}`);
        return;
    }

    //Input from the prompt
    const input = prompt("Guess a number");


    //null input -if user presses 'cancel'
    if (input === null) {
        alert('Game cancelled');
        return;
    }

    //validation for invalid inputs

    const guessn = Number(input);
    if (isNaN(guessn) || guessn <1 || guessn > 100) {
        alert('Invalid Input,Try again');
        setTimeout(startGame, 500);
        console.log(guessn);
        return;
    }

    //if the user guessed number is equal to random number
    if (guessn === answer) {
        alert(`Your guess is ${guessn}.You win!`);

        for (let cell of cells) {
            let cellNo = Number(cell.textContent)

            if (cellNo === answer) {
                cell.style.backgroundColor = 'green';
            }
        }
        return;


    }

    //chances reduction
    chances--;

    //if user guess is less than random number
    if (guessn < answer) {
        alert(`The ${guessn} is too low than the number! Guess again. \n ${chances} left.`)


        //const cells = document.querySelectorAll('.cell')
        for (let cell of cells) {
            let cellNo = Number(cell.textContent)

            if (cellNo <= guessn) {
                cell.style.backgroundColor = 'red';
            }
        }
    }
    else                                             //if number guessed > random number
    {
        alert(`The number you guessed ${guessn} is too high! Guess again \n ${chances} left.`)
        //const cells = document.querySelectorAll('.cell')
        for (let cell of cells) {
            let cellNo = Number(cell.textContent)
            if (cellNo >= guessn) {
                cell.style.backgroundColor = 'red';
            }
        }

    }

    setTimeout(startGame, 500)
}
