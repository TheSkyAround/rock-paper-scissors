let HumanScore=0;
let ComputerScore=0;
let flag=0;
function getComputerChoice(choice){
    if (choice<=0.33){
        return "rock";
    }else if(choice>0.33 && choice<=0.66){
        return "paper";
    }else{
        return "scissor";
    }
}
function getHumanChoice(){
    let inp=(prompt("Enter your choice !"));
    return inp;
}
function playRound(humanchoice,computerchoice){
      let hchoice=humanchoice.toLowerCase();
      if (hchoice=='rock' && computerchoice=='scissor'){
        console.log("You Win! Rock beats Scissor");
        HumanScore++;
        flag=2;
      }else if (hchoice=='paper' && computerchoice=='rock'){
        console.log("You Win! paper beats rock");
        HumanScore++;
        flag=2;
      }else if (hchoice=='scissor' && computerchoice=='paper'){
        console.log("You Win! scissor beats paper");
        HumanScore++;
        flag=2;
      }else if (hchoice=='rock' && computerchoice=='paper'){
        console.log("You Lose! paper beats rock");
        ComputerScore++;
        flag=2;
      }else if (hchoice=='paper' && computerchoice=='scissor'){
        console.log("You Lose! scissor beats paper");
        ComputerScore++;
        flag=2;
      }else if (hchoice=='scissor' && computerchoice=='rock'){
        console.log("You Lose! rock beats scissor");
        ComputerScore++;
        flag=2;
      }else if(hchoice==computerchoice){
        console.log("Draw! Retry again to test your Luck!");
        flag=1;
      }
}
    function playGame(){
        let i=0;
        for(i=0;i<5;i++){
            let value = Math.random();
            let returned=getComputerChoice(value);
            playRound(getHumanChoice(),returned);
            if(flag==1){
                i--;
                continue;
            }
            else{
            console.log("Player - " + HumanScore +"  Computer - " + ComputerScore );
            }
        }
        if(HumanScore>ComputerScore){
            console.log("Player Wins!");
        }else if(ComputerScore>HumanScore){
            console.log("Computer Beats your ahh");
        }
    }
    playGame();
