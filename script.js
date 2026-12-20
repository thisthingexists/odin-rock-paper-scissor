const resultdiv = document.querySelector("#result")
const scorediv =  document.querySelector("#score")
function getComputerChoice() {
    const choices = ["rock","paper","scissors"];
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex]
}


let humanScore = 0;
let computerScore = 0;


function playRound(humanChoice){
let ComputerChoice = getComputerChoice();
if (humanChoice === ComputerChoice) {
    return "Its a tie"
    } else if (humanChoice == "rock" && ComputerChoice == "paper"){
        computerScore+=1;
        return "You lose! Paper beats Rock"
    } else if (humanChoice == "rock" && ComputerChoice == "scissors"){
        humanScore+=1;
        return "You won! Rock beats Scissors"
    } else if (humanChoice == "paper" && ComputerChoice == "rock"){
        humanScore+= 1;
        return "You won! Paper beats Rock"
    } else if (humanChoice == "paper" && ComputerChoice == "scissors"){
        computerScore+= 1;
        return "You lose! Scissors beats Paper"
    } else if (humanChoice == "scissors" && ComputerChoice == "rock"){
        computerScore+= 1;
        return "You lose! Rock beats Scissors"
    } else if (humanChoice == "scissors" && ComputerChoice == "paper"){
        humanScore+=1;
        return "You won! Scissors beats Paper"
        }
    }
   

const buttons = document.querySelectorAll("button");
buttons.forEach((button) => {
    button.addEventListener("click", () =>{
        let humanChoice = button.id;
        let result = playRound(humanChoice);
        resultdiv.textContent = result;
        scorediv.textContent = `You: ${humanScore} | Computer: ${computerScore}`
        if (humanScore >=5){
            scorediv.textContent = `You win by 5 points.`
            buttons.forEach((button)=>{
                button.disabled = true;
            })
        } else if (computerScore >=5){
            scorediv.textContent = `Computer won by 5 points.`
            buttons.forEach((button)=>{
                button.disabled = true;
            })
        } 
    })
})

