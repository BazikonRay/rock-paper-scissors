let rock = "rock";
let paper = "paper";
let scissors = "scissors";
const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");
const buttons = document.querySelectorAll(".button");
let humanChoice01;
let humanChoice02;
let computerChoice;
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let n = Math.random()
    if (n < 1/3) {
        computerChoice = rock
        return computerChoice
    }
    else if (n < 2/3) {
        computerChoice = paper
        return computerChoice
    }
    else {
        computerChoice = scissors
        return computerChoice
    }
}

// function getHumanChoice() {
//     humanChoice01 = prompt("Choose: rock, paper or scissors: ")
//     humanChoice02 = humanChoice01.toLowerCase()
//     return humanChoice02
// }

function playRound(humanChoice, computerChoice) {
        if (humanChoice == "rock" && computerChoice == "rock") {
            console.log("Draw!")
        }
        else if (humanChoice == "rock" && computerChoice =="paper") {
            console.log("You lose! Paper beats rock")
            computerScore++
        }
        else if (humanChoice == "rock") {
            console.log("You win! Rock beats scissors")
            humanScore++
        }
        else if (humanChoice == "paper" && computerChoice == "rock") {
            console.log("You win! Paper beats rock")
            humanScore++
        }
        else if (humanChoice == "paper" && computerChoice == "paper") {
            console.log("Draw!")
        }
        else if (humanChoice == "paper") {
            console.log("You lose! Scissors beats paper")
            computerScore++
        }
        else if (humanChoice == "scissors" && computerChoice == "rock") {
            console.log("You lose! Rock beats scissors") 
            computerScore++
        }
        else if (humanChoice == "scissors" && computerChoice == "paper") {
            console.log("You win! Scissors beats paper")
            humanScore++
        }
        else {
            console.log("Draw!")
        }

}

// function playGame() {
//     for (let i = 0; i <5; i++) {
//         let humanSelection = getHumanChoice()
//         let computerSelection = getComputerChoice()
//         playRound(humanSelection, computerSelection)
//         if (humanScore == 3) {
//             console.log("You win the game!")
//             break;
//         }
//         else if (computerScore == 3) {
//             console.log("Computer wins the game!")
//             break;
//         }
//         else if (i == 4 && humanScore > computerScore) {
//             console.log("You win the game!")
//         }
//         else if (i == 4 && humanScore < computerScore) {
//             console.log("Computer wins the game!")
//         }
//         else if (i == 4 && humanScore == computerScore) {
//             console.log("The game is a draw!")
//         }
//     }
// }

rockButton.addEventListener("click", () => {
    humanChoice01 = rock;
    computerChoice = getComputerChoice();
    playRound(humanChoice01, computerChoice);
});

paperButton.addEventListener("click", () => {
    humanChoice01 = paper;
    computerChoice = getComputerChoice();
    playRound(humanChoice01, computerChoice);
});

scissorsButton.addEventListener("click", () => {
    humanChoice01 = scissors;
    computerChoice = getComputerChoice();
    playRound(humanChoice01, computerChoice);
});

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        document.getElementById("humanScore").textContent = humanScore;
        document.getElementById("computerScore").textContent = computerScore;
        if (humanScore == 5 || computerScore == 5) {
            document.getElementById("result").textContent = humanScore == 5 ? "You win the game!" : "Computer wins the game!";
            return;
        }
    });
});