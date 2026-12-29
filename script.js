let HumanScore=0;
let ComputerScore=0;
let flag=0;
function getComputerChoice(choice){
    if (choice<=0.33){
        return "rock";
    }else if(choice>0.33 && choice<=0.66){
        return "paper";
    }else{
        return "scissors";
    }
}
function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        return "It's a tie!";
    }

    if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        HumanScore++;
        return "You win!";
    } else {
        ComputerScore++;
        return "Computer wins!";
    }
}
const buttons = document.querySelectorAll(".buttons button");
const Score = document.querySelector(".score");
const score = document.getElementById("score");
const head = document.getElementById("head");
const winnerText = document.getElementById("winner");
const playAgain = document.querySelector(".play-again");
const computerCard = document.getElementById("computerCard");
const playerCard = document.getElementById("playerCard");
winnerText.textContent = "First to Five points wins !";
score.textContent = "score";
playAgain.style.display = "none";
playAgain.textContent = "Play Again ?";
buttons.forEach((button) => {
  button.addEventListener("click",() => {
    const computerChoice = getComputerChoice(Math.random());
    const humanChoice = button.id;
    const winner = playRound(humanChoice,computerChoice);
    computerCard.src =`IMAGES/${computerChoice}.png`;
    playerCard.src =`IMAGES/${humanChoice}.png`;
    if(HumanScore==5){
      winnerText.textContent = `Game Won ! , but well you just beat a clanker :)`;
      playAgain.style.display = "block";
      buttons.forEach((button) => {
        button.disabled = true;
      })
    }
    else if(ComputerScore==5){
      winnerText.textContent = `Game Over ! Yikes you lost against a Clanker?`;
      playAgain.style.display = "block";
      buttons.forEach((button) => {
        button.disabled = true;
      })
    }
    else{
      winnerText.textContent = winner;
    }
    head.textContent = `Human: ${HumanScore} | Computer: ${ComputerScore}`;
    
  })
})
playAgain.addEventListener("click",() =>{
    HumanScore = 0;
    ComputerScore = 0;
    winnerText.textContent = "";
    buttons.forEach((button) =>{
        button.disabled = false;
    })
    head.textContent = `Human: ${HumanScore} | Computer: ${ComputerScore}`;
    playAgain.style.display = "none";
    winnerText.textContent = "First to Five points wins !";
    computerCard.src =`IMAGES/Monochrome Joker Card Placeholder.png`;
    playerCard.src =`IMAGES/Monochrome Joker Card Placeholder.png`;
})
