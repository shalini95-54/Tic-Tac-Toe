let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset-btn");
let newGamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turn0=true;
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],

];
const resetgame=()=>{
    turn0=true;
    enableboxes();
    msgcontainer.classList.add("hide");

};

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        box.innerText=turn0?"x":"0";
        if(turn0==true){
            box.style.color="red";
        }else{
            box.style.color="blue";
        }
        turn0=!turn0;
        box.disabled=true;
        checkWinner();
    });
});

const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";    }
}


const showWinner= (winner) => {
    msg.innerText=`congratulations, Winner is ${winner}`;
    msgcontainer.classList.remove("hide");
    disableboxes();
}
const checkWinner=()=>{
    for(let patterns of winPatterns){
        let pos1=boxes[patterns[0]].innerText;
          let pos2=  boxes[patterns[1]].innerText;
           let pos3= boxes[patterns[2]].innerText;
           if(pos1!=""&& pos2!="" && pos3!=""){
            if(pos1==pos2&& pos2==pos3){
                console.log("winner",pos1);
                showWinner(pos1);
            }


    }
}
};
newGamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);