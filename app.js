let gameSeq = [];
let userSeq = [];

let btns = ["one", "two", "three", "four"];

let started = false;
let level = 0;

let highScore = localStorage.getItem("highScore") || 0;

let h2 = document.querySelector("h2");

// document.addEventListener("keypress", function() {
//     if (started == false) {
//         document.querySelector("body").style.backgroundColor = "pink";
//         console.log("game started!");
//         started = true;
//         levelUp();
//     }
// });
function startGame() {
    if (!started) {
        document.querySelector("body").style.backgroundColor = "pink";
        document.getElementById("startBtn").style.display = "none";
        console.log("game started!");
        started = true;
        levelUp();
    }
}

//For desktop (keyboard)
document.addEventListener("keypress", startGame);

//For mobile (Start Button)
document.getElementById("startBtn").addEventListener("click", startGame);

function gameFLash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 300);
}

function userFLash(btn) {
    btn.classList.add("userFlash");
    setTimeout(function() {
        btn.classList.remove("userFlash");
    }, 250);
}

function levelUp() {
    userSeq = [];
    level++;
    document.getElementById("high").innerText = `High Score: ${highScore}`;
    h2.innerText = `Level ${level}`;

    let rIndx = Math.floor(Math.random() * 4);
    let rOptn = btns[rIndx];
    let rBtn = document.querySelector(`.${rOptn}`);
    gameSeq.push(rOptn);
    gameFLash(rBtn);
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        if (level > highScore) {
            highScore = level;
            localStorage.setItem("highScore", highScore);
            document.getElementById("high").innerText = `High Score: ${highScore}`;
        }
        h2.innerHTML = `Oops! Game Over!<br> Your Score was: <b>${level}</b><br>Press any key to start again.`;
        document.querySelector("body").style.backgroundColor = "red";
        // setTimeout(function() {
        //     document.querySelector("body").style.backgroundColor = "pink";
        // }, 150);
        reset();
    }
}

function btnPress() {
    let btn = this;
    userFLash(btn);
    let userOptn = btn.getAttribute("id");
    userSeq.push(userOptn);
    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (b of allBtns) {
    b.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
    document.getElementById("startBtn").style.display = "inline-block";
}

document.getElementById("howBtn").addEventListener("click", function() {
    let instr = document.getElementById("instructions");
    if (instr.style.display === "none") {
        instr.style.display = "block";
        this.innerText = "Hide Instructions";
    } else {
        instr.style.display = "none";
        this.innerText = "How to Play";
    }
});