let userscore = 0;
let computerscore = 0;
let roundCount = 0;
let totalRounds = 10;
let playerName = "";


const choices = document.querySelectorAll('.choice');
const message = document.querySelector('#message');
const userScore = document.querySelector('#user-score');
const computerScore = document.querySelector('#computer-score');
const playerNameDisplay = document.querySelector('#player-name');
const nameInput = document.querySelector('#name-input');
const startBtn = document.querySelector('#start-btn');
const gameArea = document.querySelector('.game-area');

startBtn.addEventListener('click', () => {
    playerName = nameInput.value.trim();
    if(playerName === ""){
        alert("Please enter your name to start the game.");
        return;
    }

    playerNameDisplay.innerText = playerName;
    document.querySelector('.name-container').style.display = "none";
    gameArea.style.display = "block";
});

const genComputerChoice = () => {
    const computerChoices = ['rock','paper','scissors'];
    const randomNumber = Math.floor(Math.random() * 3);
    return computerChoices[randomNumber];
}

const drawGame = () => {
    message.innerText = "It's a draw!";
    message.style.backgroundColor = "lightgrey";
}

const showWinner = (userWins ,userChoice , computerChoice) => {
    if (userWins){
        userscore++;
        userScore.innerText = userscore;
        message.innerText = `${playerName} wins this round! ${userChoice} beats ${computerChoice}`;
        message.style.backgroundColor = "#FFB6C1";
    } else{
        computerscore++;
        computerScore.innerText = computerscore;
        message.innerText = `Computer wins this round! ${computerChoice} beats ${playerName}'s ${userChoice}`;
        message.style.backgroundColor = "#ADD8E6";
    }
};
const checkFinalWinner = () => {

    choices.forEach((choice) => (choice.style.pointerEvents = "none"));

    let finalMsg = ""
    let bgColor = ""

    if(userscore > computerscore){
        finalMsg = `🎉 Congratulations ${playerName}, you won the match! 🏆`;
        bgColor = "#87CEFA";
    }else if (computerscore > userscore){
        finalMsg = `💻 Computer wins the match! Better luck next time, ${playerName}!`;
        bgColor = "#87CEFA"
    }
     else {
        finalMsg = `🤝 It's a tie! Well played, ${playerName}!`;
        bgColor = "#FFD580";
    }

    setTimeout(() => {

        message.innerText = finalMsg;
        message.style.backgroundColor = bgColor;
        message.classList.add("congrats");

        // Add confetti animation - FIXED VERSION
        const confettiContainer = document.createElement("div");
        confettiContainer.classList.add("confetti-container");
        confettiContainer.style.position = "fixed";
        confettiContainer.style.top = "0";
        confettiContainer.style.left = "0";
        confettiContainer.style.width = "100%";
        confettiContainer.style.height = "100%";
        confettiContainer.style.pointerEvents = "none";
        confettiContainer.style.zIndex = "999";
        document.body.appendChild(confettiContainer);

        // Create colorful confetti
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#f9ca24', '#6c5ce7', '#a29bfe', '#fd79a8', '#fdcb6e'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement("div");
            confetti.classList.add("confetti");
            confetti.style.position = "fixed";
            confetti.style.left = Math.random() * 100 + "vw";
            confetti.style.top = "-10px";
            confetti.style.width = "10px";
            confetti.style.height = "10px";
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.borderRadius = "50%";
            confetti.style.animationDelay = Math.random() * 3 + "s";
            confetti.style.animationDuration = (Math.random() * 3 + 3) + "s";
            confettiContainer.appendChild(confetti);
        }

        // Add restart button
        const restartBtn = document.createElement("button");
        restartBtn.innerText = "Play Again";
        restartBtn.classList.add("restart-btn");
        restartBtn.addEventListener("click",() => location.reload());
        document.querySelector(".msg-container").appendChild(restartBtn);
    }, 500);
};

const playGame = (userChoice) => {
    if (roundCount >= totalRounds) return;

    roundCount++;
    const computerChoice = genComputerChoice();
    if(userChoice === computerChoice){
        drawGame();
    } 
    else{ 
        let userWins = true;
        // User wins conditions and computer wins conditions using ? operator and ture false 
        if(userChoice === 'rock'){
            userWins = computerChoice === 'paper' ? false : true;
        }
        else if(userChoice === 'paper'){
            userWins = computerChoice === 'scissors' ? false : true;
        }
        else{
            userWins = computerChoice === 'rock' ? false : true ;
        }
    showWinner(userWins , userChoice , computerChoice);
    }

    if(roundCount === totalRounds){
        setTimeout(checkFinalWinner,1000);
    }
};

choices.forEach((choice) => {
    choice.addEventListener('click', () => {
        if(!playerName){
            alert("Please Enter Your Name First!");
            return;
        }
        playGame(choice.getAttribute("id"));
    });
});