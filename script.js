const grid = document.getElementById("grid-container");  //element
//const fragment = document.createDocumentFragment();   //fragment
for (let i = 1; i <= 100; i++) {
    const div = document.createElement("div");
    div.classList.add("box");
    div.textContent = i;
    //div.style.backgroundColor="#ffd6a3"; // odd
    grid.appendChild(div);
}

//Random number generator
const answer = Math.floor(Math.random() * 100) + 1;
//Maximum no of guesses allowed.
let chances = 10;

setTimeout(startGame, 1000)

function startGame()
 {

 //Input from the prompt
    const guessn = Number(prompt("Guess a number"));
   //if the user guessed number is equal to random number
    if (guessn === answer) {
        alert(`Your guess is ${guessn}.You win!`);
        //return;
        const boxes = document.querySelectorAll('.box')
          for (let box of boxes){

            let boxNo = Number(box.textContent)

             if (boxNo === answer) {
            box.style.backgroundColor = 'green';
        }
    }
    return;
}
//if user guess is less than random number
 else if (guessn < answer) 
    {
      alert(`The ${guessn} is too low than the number! Guess again. \n ${chances} left.`)


       const boxes = document.querySelectorAll('.box')
       for (let box of boxes) {
           let boxNo = Number(box.textContent)

              if (boxNo <= guessn) {
                box.style.backgroundColor = 'red';
            }
        }
   }
else
    //if number guessed > random number
     {
        alert(`The number you guessed ${guessn} is too high! Guess again \n ${chances} left.`)
        const boxes = document.querySelectorAll('.box')
        for (let box of boxes) {
           let boxNo = Number(box.textContent)
             if (boxNo >= guessn) {
               box.style.backgroundColor = 'red';
           }
       }

   }
  //if 0 number of chances to guess left
   if (chances === 0) 
    {
    alert('No more chances left to guess.You Lose!')
    return;
    }


  chances--;

   setTimeout(startGame, 1000)
}
//startGame();

//document.addEventListener("click", () => {
