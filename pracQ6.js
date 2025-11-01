// Practice Q6
let gameNum = 25;

let userNum = prompt("Guess the game number : ");

while(userNum != gameNum) {//game
    userNum = prompt("You entered wrong number. Guess again : ");
}

console.log("Congratulations, you entered the right number");