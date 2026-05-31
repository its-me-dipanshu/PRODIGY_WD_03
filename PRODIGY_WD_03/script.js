const boxes =
document.querySelectorAll(".box");

const statusText =
document.getElementById("status");

const resetBtn =
document.getElementById("reset");

const newGameBtn =
document.getElementById("newgame");



let currentPlayer = "X";

let gameActive = true;



const winPatterns = [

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

    box.addEventListener("click", ()=>{

   

        if(
            box.innerHTML !== ""
            || !gameActive
        ){

            return;

        }



        box.innerHTML =
        currentPlayer;

     

        checkWinner();

   

        currentPlayer =
        currentPlayer === "X"
        ? "O"
        : "X";

        // Update Status

        if(gameActive){

            statusText.innerHTML =
            `Player ${currentPlayer} Turn`;

        }

    });

});



function checkWinner(){

    for(let pattern of winPatterns){

        let [a,b,c] = pattern;

        if(

            boxes[a].innerHTML &&

            boxes[a].innerHTML
            === boxes[b].innerHTML &&

            boxes[a].innerHTML
            === boxes[c].innerHTML

        ){

      

            statusText.innerHTML =
            `Player ${boxes[a].innerHTML} Wins!`;

            gameActive = false;

            // Highlight Winner

            boxes[a].style.background =
            "#22c55e";

            boxes[b].style.background =
            "#22c55e";

            boxes[c].style.background =
            "#22c55e";

            return;

        }

    }


    let draw = true;

    boxes.forEach((box)=>{

        if(box.innerHTML === ""){

            draw = false;

        }

    });



    if(draw){

        statusText.innerHTML =
        "Match Draw!";

        gameActive = false;

    }

}

// Reset Function

function resetGame(){

    boxes.forEach((box)=>{

        box.innerHTML = "";

        box.style.background =
        "#1e293b";

    });

    currentPlayer = "X";

    gameActive = true;

    statusText.innerHTML =
    "Player X Turn";

}



resetBtn.addEventListener(
"click",
resetGame
);



newGameBtn.addEventListener(
"click",
resetGame
);