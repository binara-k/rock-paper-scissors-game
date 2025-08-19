const choices = document.querySelectorAll(".choice");
const userChoiceDisplay = document.getElementById("user-choice");
const computerChoiceDisplay = document.getElementById("computer-choice");
const winnerDisplay = document.getElementById("winner");

const options = ["rock", "paper", "scissors"];

choices.forEach(choice => {
  choice.addEventListener("click", () => {
    const userChoice = choice.dataset.choice;
    const computerChoice = options[Math.floor(Math.random() * 3)];
    let winner = "";

    if (userChoice === computerChoice) {
      winner = "It's a Draw!";
    } else if (
      (userChoice === "rock" && computerChoice === "scissors") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissors" && computerChoice === "paper")
    ) {
      winner = "You Win! ";
    } else {
      winner = "Computer Wins ";
    }
    
    userChoiceDisplay.innerHTML = `You chose: <i class="fa-solid fa-hand-${userChoice === "rock" ? "back-fist" : userChoice}"></i> ${userChoice}`;
    computerChoiceDisplay.innerHTML = `Computer chose: <i class="fa-solid fa-hand-${computerChoice === "rock" ? "back-fist" : computerChoice}"></i> ${computerChoice}`;
    winnerDisplay.textContent = `Winner: ${winner}`;
  });
});
