// Holds the board data
const Gameboard = (function() {
    const board = ["", "", "", "", "", "", "", "", ""]

    const getBoard = () => board;
    const placeMark = (index, mark) => {
        if (board[index] === "") {
            board[index] = mark;
        }
    };

    const resetBoard = () => {
        for (let i = 0; i < board.length; i++) {
            board[i] = "";
        }
    };

    return {getBoard, placeMark, resetBoard};
})();

function createPlayer(name, marker) {
    return { name, marker };
}

// Edits HTML explicitly
const displayController = (function() {

    const squares = document.querySelectorAll(".square");
    
    squares.forEach((square) => {
        square.addEventListener("click", () => {
            const indexValue = square.dataset.index;

            gameController.playRound(indexValue);
        });
    });

    const render = (mark, index) => {
        const board = Gameboard.getBoard();

        const squares = document.querySelectorAll(".square");

        board.forEach((mark, index) => {
            squares[index].textContent = mark;
        })
    }

    const setMessage = (text) => {
        const message = document.getElementById("message");
        
        message.textContent = text;
    }

    const restartBtn = document.getElementById("restart-btn");
    
    restartBtn.addEventListener("click", () => {
        gameController.restartGame();
    });

    const toggleRestartBtn = (show) => {
            if (show) {
                restartBtn.style.display = "block"; // Show it
            } else {
                restartBtn.style.display = "none";  // Hide it
            }
        };

    return {render, setMessage, toggleRestartBtn};
})();

// Controls the logic of the game
const gameController = (function() {
    
    const players = [
        {name: "Player 1", marker: "X"},
        {name: "Playert 2", marker: "O"}
    ]
    
    let activePlayer = players[0];

    let isGameOver = false;

    const winningCombo = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], //Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6] // Diagonal
    ];

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    }

    const getActivePlayer = () => activePlayer;

    const checkGameStatus = (board) => {
        for (let i = 0; i < winningCombo.length; i++) {
            const [a, b, c] = winningCombo[i];

            if (board[a] === activePlayer.marker &&
                board[b] === activePlayer.marker &&
                board[c] === activePlayer.marker
            ) {return true;} 
        }
        return false;
    }

    const playRound = (index) => {
        
        if (isGameOver) {return;}

        const board = Gameboard.getBoard();

        // Check if spot is empty
        if (board[index] !== "") {return;}

        Gameboard.placeMark(index, activePlayer.marker);

        displayController.render(activePlayer.mark, index);

        // Check if a player won
        if (checkGameStatus(board)) {
            isGameOver = true;
            displayController.setMessage(`${activePlayer.name} Wins!`);
            displayController.toggleRestartBtn(true);
            return;
        }

        // Check if game is a tie
        if (!board.includes("")) {
            isGameOver = true;
            displayController.setMessage("It's a tie!");
            displayController.toggleRestartBtn(true);
            return;
        }

        // If no one won or tied, switch players
        switchPlayerTurn();
        console.log(`${activePlayer.name}'s turn.`)
    }


    const restartGame = () => {
        Gameboard.resetBoard();
        isGameOver = false;
        activePlayer = players[0];
        displayController.setMessage("");
        displayController.toggleRestartBtn(false);
        displayController.render();
    }
    
    return {playRound, getActivePlayer, restartGame};
})();