function getComputerChoice() {
    const choices = ["rock","paper","scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex]
}

function getHumanChoice(){
    let choice = prompt("Enter your choice: ")
    return choice.toLowerCase()
}

function playGame(){
    let computerScore = 0;
    let humanScore = 0;
    function playRound(humanChoice,computerChoice){
        if (humanChoice === computerChoice) {
            return "Its a tie"
        } else if (humanChoice == "rock" && computerChoice == "paper"){
            computerScore+=1;
            return "You lose! Paper beats Rock"
        } else if (humanChoice == "rock" && computerChoice == "scissors"){
            humanScore+=1;
            return "You won! Rock beats Scissors"
        } else if (humanChoice == "paper" && computerChoice == "rock"){
            humanScore+= 1;
            return "You won! Paper beats Rock"
        } else if (humanChoice == "paper" && computerChoice == "scissors"){
            computerScore+= 1;
            return "You lose! Scissors beats Paper"
        } else if (humanChoice == "scissors" && computerChoice == "rock"){
            computerScore+= 1;
            return "You lose! Rock beats Scissors"
        } else if (humanChoice == "scissors" && computerChoice == "paper"){
            humanScore+=1;
            return "You won! Scissors beats Paper"
        }
    }
    for (let i = 1;i<=5;i++){
        console.log(playRound(getHumanChoice(),getComputerChoice()))
    }
    if (computerScore > humanScore){
        return `Computer won by ${computerScore} points.`
    } else if (computerScore < humanScore){
        return `You won by ${humanScore} points.`
    } else {
        return "This was a tie"
    }
}

console.log(playGame())