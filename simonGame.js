let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;
let startbtn=document.getElementById("startGame");
let h2=document.createElement("h2");

let btnsCol=["red","yellow","purple","blue"];

startbtn.addEventListener("click",function(){
    if(started ==false){
        
        started=true;
        this.disabled=true;
        document.querySelectorAll(".remove").forEach(el=>{
            el.style.display="none";//"block" to show
        });
        levelUp();
    }
});


function levelUp(){
    userSeq=[];
    level++;
    h2.innerHTML=`<h2>Level ${level}</h2>`; 
    document.querySelector("body").prepend(h2);
    let randIndx=Math.floor(Math.random()*3);
    let randCol=btnsCol[randIndx];
    gameSeq.push(randCol);
    console.log(gameSeq);
    flashAllbuttons()
    //gamebtnflashup( document.querySelector(`.${randCol}`));

}

function flashAllbuttons(){
    gameSeq.forEach((ele,index)=>{
        setTimeout(()=>{
            gamebtnflashup(document.querySelector(`.${ele}`));
        },index*800);

    });
}

function gamebtnflashup(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },500);
}

function user_btnflashup(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },200);

}
function chechAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(()=>{
                levelUp();
            },1000);
        }
    }else{
        h2.innerHTML=`Game Over!!!<br>Your score was ${level}`;
        startbtn.innerText="Restart Game";
        reset();
    }
}

function btnpress(){
    let btn=this;
    user_btnflashup(btn);
    userCol=btn.getAttribute("id");
    userSeq.push(userCol);
    console.log(userSeq);
    chechAns(userSeq.length-1);
}
let btns=document.querySelectorAll(".btn");
for(btn of btns){
    btn.addEventListener("click",btnpress);
}

function reset(){
    startbtn.disabled=false;
    started=false;
    gameSeq=[];
    level=0;
}