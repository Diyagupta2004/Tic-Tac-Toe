let boxes=document.querySelectorAll('.box');
let resetbtn=document.getElementById('reset-btn');
let newbtn=document.querySelector('#new-btn');
let msgContainer=document.querySelector('.msg-container');
let msg=document.querySelector('#msg');

let turn0= true;
let arr=[
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turn0){
            box.innerText="O";
            box.style.color="white";
            turn0=false;

        }
        else{
            box.innerText="X";
            box.style.color="lavender";
            turn0=true;
        }
        box.disabled=true;

        checkwinner();

    })
});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }

}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }

}
const showWinner=(winner)=>{
    msg.innerText=`Congrats! ${winner} has won the game`;
    msgContainer.classList.remove('hide');
    disableBoxes();
}

const checkwinner=()=>{
    for( let pattern of arr){
        let box1=boxes[pattern[0]].innerText;
        let box2=boxes[pattern[1]].innerText;
        let box3=boxes[pattern[2]].innerText;
        if(box1!=="" && box2!=="" && box3!==""){
            if(box1===box2 && box2===box3){

                showWinner(box1);


            }
        }

    }


};

const resetGame=()=>{
    turn0=true;
    enableBoxes();
    msgContainer.classList.add('hide');
};
newgamebtn.addEventListener('click',resetGame);
resetbtn.addEventListener('click',resetGame);
