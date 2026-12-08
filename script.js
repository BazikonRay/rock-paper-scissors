let rock = "rock";
let paper = "paper";
let scissors = "scissors";
let answer;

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
    answer = prompt("Choose: rock, paper or scissors: ")
}

