let rock = "rock";
let paper = "paper";
let scissors = "scissors";
let humanChoice;
let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let n = Math.random()
    if (n < 1/3) {
        return rock
    }
    else if (n < 2/3) {
        return paper
    }
    else {
        return scissors
    }
}

function getHumanChoice() {
    humanChoice = prompt("Choose: rock, paper or scissors: ")
}
