let rock = "rock";
let paper = "paper";
let scissors = "scissors";
let humanChoice;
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

function getHumanChoice() {
    humanChoice = prompt("Choose: rock, paper or scissors: ")
    return humanChoice.toLowerCase()
}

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

const humanSelection = getHumanChoice()
const computerSelection = getComputerChoice()

function playGame() {
    if humanScore || 
    playRound(humanSelection, computerSelection)
}