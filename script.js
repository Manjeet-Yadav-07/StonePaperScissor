
let result = document.getElementById("result");
let userscore = document.getElementById("user-score");
let computerscore = document.getElementById("computer-score");
let btn = document.getElementById("button");
let choices = document.querySelectorAll(".choice");
let msg = document.getElementById("mess");

let user = 0
let comp = 0

const draw = () =>{
    console.log("Game Draw!");
    msg.innerText = "Game was a Draw! Play again";
    msg.style.backgroundColor = "grey";
    msg.style.color = "white";

}
const winner = (userwin) =>{
    if(userwin){
        user++;
        userscore.innerText= user;
        console.log("you win!")
        msg.innerText="you win!"
        msg.style.backgroundColor = "green";
        msg.style.color = "white";
    }else{
        comp++;
        computerscore.innerText=comp;
        console.log("you lose");
        msg.innerText="you lose.";
        msg.style.backgroundColor = "red";
        msg.style.color = "white";
    }
};

const comchoice = () =>{
    const choice = ["stone" , "paper" , "scissor"];
    let idx =  Math.floor(Math.random() * 3);
    return choice[idx];

}
let play = (userchoice => {
    console.log(userchoice);
    const compcho = comchoice();
    console.log(compcho);
    result.innerText = `You: ${userchoice} | Computer: ${compcho}`;
    if (userchoice===compcho){
        draw();

    }else{
        let userwin= true;
        if(userchoice==="stone"){
            userwin=compcho ==="paper"? false:true;
        }
        else if(userchoice==="paper"){
            userwin=compcho==="scissor"? false:true;

        }
        else{
            userwin=compcho==="stone" ? false:true;
        }
        winner(userwin);
    }

} );

choices.forEach((choice) => {
    choice.addEventListener("click" ,() =>{
        const userchoice = choice.getAttribute("id");
        play(userchoice);

    })
    
});

btn.addEventListener("click", () => {
    user = 0;
    comp = 0;
    userscore.innerText = 0;
    computerscore.innerText = 0;
    result.innerText = "Make your move!";
    msg.innerText = "Start your game!";
    msg.style.backgroundColor = "aqua";
    msg.style.color = "#333";
});
