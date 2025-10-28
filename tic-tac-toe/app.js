let boxes = document.querySelectorAll('.box');
let resetButton = document.getElementById('reset-btn');
let newGameButton = document.getElementById('new-btn');
let msgContainer = document.querySelector('.msg-container');
let msg = document.getElementById('msg');
let darkModeToggle = document.getElementById('dark-mode-toggle');

let currentPlayerO = true;
let count = 0;

let playerO = prompt("Enter name for Player O:", "Player O");
let playerX = prompt("Enter name for Player X:", "Player X");

if (playerO === null || playerO.trim() === ""){
    playerO = "Player O";
}

if (playerX === null || playerX.trim() === ""){
    playerX = "Player X";
}

const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let turnDisplay = document.getElementById('turn-display');
const updateTurn = () => {
    let currentName = currentPlayerO ? playerO : playerX;
    turnDisplay.innerText = `It's ${currentName}'s turn ( ${currentPlayerO ? "O" : "X"} )`;
};

boxes.forEach((box) => {
    box.addEventListener('click', () => {

        if (currentPlayerO){  // true means O's turn
            box.innerText = "O";
            currentPlayerO = false;
        } else { // false means X's turn
            box.innerText = "X";
            currentPlayerO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkWinner();

        if(count === 9 && !isWinner){
            gameDraw();
        }
        updateTurn();
    });
});

const resetGame = () => {
    currentPlayerO = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add('hide');
    boxes.forEach(box => box.classList.remove('winner'));
    updateTurn();
};

const enableBoxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};

const disableBoxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};

const gameDraw = () => {
    msg.innerText = `The game is a draw!`;
    msgContainer.classList.remove('hide');
    disableBoxes();
};

const showWinner = (winnerSymbol) => {
    let winnerName = winnerSymbol === "O" ? playerO : playerX;

    confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 }
});

    for(let pattern of winPatterns){
        let [a,b,c] = pattern;
        if( boxes[a].innerText === winnerSymbol &&
            boxes[b].innerText === winnerSymbol &&
            boxes[c].innerText === winnerSymbol){
                boxes[a].classList.add('winner');
                boxes[b].classList.add('winner');
                boxes[c].classList.add('winner');
                break;
            }
    }
    msg.innerText = `🎉 Congratulations ${winnerName} has won the game!`;
    msgContainer.classList.remove('hide'); 
    disableBoxes();

};


const checkWinner = () => {
    for (let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;    

        if (pos1val !== "" && pos2val !== ""&& pos3val !== ""){
            if(pos1val === pos2val && pos2val === pos3val){
                showWinner(pos1val);
                return true;
            }
        }
    }
    return false;
};


darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        darkModeToggle.innerText = "Light Mode";
    } else {
        darkModeToggle.innerText = "Dark Mode";
    }
});

resetButton.addEventListener('click', resetGame);
newGameButton.addEventListener('click', resetGame);

updateTurn();