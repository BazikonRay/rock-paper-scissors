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
