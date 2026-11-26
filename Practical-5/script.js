const board = document.getElementById("board");
const dice = document.getElementById("dice");
const turn = document.getElementById("turn");
const message = document.getElementById("message");
const rollBtn = document.getElementById("rollBtn");
const resetBtn = document.getElementById("resetBtn");

const p1Display = document.getElementById("p1");
const p2Display = document.getElementById("p2");

// Ladders: starting square -> ending square
const ladders = {
    3: 22,
    8: 30,
    20: 41,
    28: 77,
    50: 67,
    71: 92,
    80: 99
};

// Snakes: starting square -> ending square
const snakes = {
    27: 5,
    40: 18,
    43: 22,
    54: 34,
    66: 45,
    76: 58,
    89: 68,
    99: 79
};

let positions = [1, 1];
let currentPlayer = 0;
let gameOver = false;

// Create a board numbered in a zigzag pattern
function createBoard() {
    board.innerHTML = "";

    for (let row = 9; row >= 0; row--) {
        let numbers = [];

        for (let col = 1; col <= 10; col++) {
            numbers.push(row * 10 + col);
        }

        if (row % 2 === 1) {
            numbers.reverse();
        }

        numbers.forEach(number => {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.id = `cell-${number}`;

            const numberLabel = document.createElement("span");
            numberLabel.textContent = number;
            cell.appendChild(numberLabel);

            if (ladders[number]) {
                cell.classList.add("ladder");
                cell.title = `Ladder to ${ladders[number]}`;
            }

            if (snakes[number]) {
                cell.classList.add("snake");
                cell.title = `Snake to ${snakes[number]}`;
            }

            const tokens = document.createElement("div");
            tokens.classList.add("tokens");
            tokens.id = `tokens-${number}`;
            cell.appendChild(tokens);

            board.appendChild(cell);
        });
    }

    updateBoard();
}

// Display both players on the board
function updateBoard() {
    document.querySelectorAll(".tokens").forEach(token => {
        token.innerHTML = "";
    });

    positions.forEach((position, index) => {
        const token = document.createElement("span");
        token.classList.add("token", index === 0 ? "red" : "blue");

        document.getElementById(`tokens-${position}`).appendChild(token);
    });

    p1Display.textContent = positions[0];
    p2Display.textContent = positions[1];
}

// Roll the dice and move the current player
function rollDice() {
    if (gameOver) return;

    const roll = Math.floor(Math.random() * 6) + 1;

    dice.textContent = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"][roll - 1];

    let position = positions[currentPlayer];

    message.textContent = `Player ${currentPlayer + 1} rolled ${roll}.`;

    if (position + roll > 100) {
        message.textContent += " You need an exact roll to reach 100.";
    } else {
        position += roll;

        if (ladders[position]) {
            message.textContent = `🪜 Great! Player ${currentPlayer + 1} climbed from ${position} to ${ladders[position]}.`;
            position = ladders[position];
        } else if (snakes[position]) {
            message.textContent = `🐍 Oh no! Player ${currentPlayer + 1} slid from ${position} to ${snakes[position]}.`;
            position = snakes[position];
        }

        positions[currentPlayer] = position;
    }

    updateBoard();

    // Check for winner
    if (positions[currentPlayer] === 100) {
        turn.textContent = `🏆 Player ${currentPlayer + 1} Wins!`;
        message.textContent = "Congratulations! You won the game!";
        gameOver = true;
        rollBtn.disabled = true;
        return;
    }

    // Switch turns
    currentPlayer = 1 - currentPlayer;
    turn.textContent = `Player ${currentPlayer + 1}'s Turn`;
}

// Restart the game
function restartGame() {
    positions = [1, 1];
    currentPlayer = 0;
    gameOver = false;

    dice.textContent = "🎲";
    turn.textContent = "Player 1's Turn";
    message.textContent = "Roll the dice to start!";
    rollBtn.disabled = false;

    updateBoard();
}

rollBtn.addEventListener("click", rollDice);
resetBtn.addEventListener("click", restartGame);

createBoard();
