//fucntion for computer to choose random option between rock [paper and scissot]
function getComputerChoice() {
  let number = Math.floor(Math.random() * 3) + 1;
  let result = "";

  if (number === 1) {
    result = "rock";
  } else if (number === 2) {
    result = "paper";
  } else {
    result = "scissors";
  }

  return result;
}


const rockButton = document.querySelector("#rock");
const paperButton = document.querySelector("#paper");
const scissorsButton = document.querySelector("#scissors");

const resultDiv = document.querySelector("#result");
const scoreDiv = document.querySelector("#score");

  let humanScore = 0;
  let computerScore = 0;
  let draw = 0;

rockButton.addEventListener("click", function () {
  const computerSelection = getComputerChoice();

  playRound("rock", computerSelection);
});
paperButton.addEventListener("click", function () {
  const computerSelection = getComputerChoice();

  playRound("paper", computerSelection);
});
scissorsButton.addEventListener("click", function () {
  const computerSelection = getComputerChoice();

  playRound("scissors", computerSelection);
});


  function playRound(humanChoice, computerChoice) {

      if (humanScore === 5 || computerScore === 5) {
    return;
  }

    //rule of the game in rock paper and scissor
    if (humanChoice === computerChoice) {
      resultDiv.textContent = "It's a draw, nobody wins!";
      draw++;
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
      resultDiv.textContent = "Human won, rock beats scissors!";
      humanScore++;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
     resultDiv.textContent = "Human won, paper beats rock!";
      humanScore++;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
      resultDiv.textContent = "Human won, scissors beats paper!";
      humanScore++;
    } else if (humanChoice === "rock" && computerChoice === "paper") {
      resultDiv.textContent = "Computer won, paper beats rock!";
      computerScore++;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
      resultDiv.textContent = "Computer won, scissors beats paper!";
      computerScore++;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
      resultDiv.textContent = "Computer won, rock beats scissors!";
      computerScore++;
    } else {
      resultDiv.textContent = "Invalid input.";
    }

   if (humanScore === 5) {
  resultDiv.textContent = "Human wins the whole game!";
}

if (computerScore === 5) {
  resultDiv.textContent = "Computer wins the whole game!";
}


    scoreDiv.textContent =
  "Human Score: " + humanScore +
  " | Computer Score: " + computerScore +
  " | Draws: " + draw;
   
  
  }






