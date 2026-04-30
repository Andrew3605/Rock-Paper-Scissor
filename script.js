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

function getHumanChoice() {
  let answer = prompt("Choose between rock, paper, or scissors:").toLowerCase();
  return answer;
}

function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let draw = 0;

  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log("It's a draw, nobody wins!");
      draw++;
    } else if (humanChoice === "rock" && computerChoice === "scissors") {
      console.log("Human won, rock beats scissors!");
      humanScore++;
    } else if (humanChoice === "paper" && computerChoice === "rock") {
      console.log("Human won, paper beats rock!");
      humanScore++;
    } else if (humanChoice === "scissors" && computerChoice === "paper") {
      console.log("Human won, scissors beats paper!");
      humanScore++;
    } else if (humanChoice === "rock" && computerChoice === "paper") {
      console.log("Computer won, paper beats rock!");
      computerScore++;
    } else if (humanChoice === "paper" && computerChoice === "scissors") {
      console.log("Computer won, scissors beats paper!");
      computerScore++;
    } else if (humanChoice === "scissors" && computerChoice === "rock") {
      console.log("Computer won, rock beats scissors!");
      computerScore++;
    } else {
      console.log("Invalid input.");
    }
  }

  for (let round = 1; round <= 5; round++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();

    console.log("Round " + round);
    console.log("Human chose: " + humanSelection);
    console.log("Computer chose: " + computerSelection);

    playRound(humanSelection, computerSelection);

    console.log("Human Score: " + humanScore);
    console.log("Computer Score: " + computerScore);
    console.log("Draws: " + draw);
    console.log("-------------------");
  }

  if (humanScore > computerScore) {
    console.log("Human wins the whole game!");
  } else if (computerScore > humanScore) {
    console.log("Computer wins the whole game!");
  } else {
    console.log("The whole game is a draw!");
  }
}

playGame();