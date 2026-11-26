const board = document.getElementById("chessBoard"); 
board.style.width = "480px"; 
board.style.height = "480px"; 
board.style.display = "grid"; 
board.style.gridTemplateColumns = "repeat(8, 60px)"; 
board.style.gridTemplateRows = "repeat(8, 60px)"; 
board.style.margin = "50px auto"; 
board.style.border = "5px solid #333"; 

let pieces = [ 
    ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"], 
    ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"], 
    ["", "", "", "", "", "", ""], 
    ["", "", "", "", "", "", ""], 
    ["", "", "", "", "", "", ""], 
    ["", "", "", "", "", "", ""], 
    ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"], 
    ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"] 
];

let selectedRow = null; 
let selectedCol = null; 

function createBoard() { 
    board.innerHTML = ""; 
    for (let row = 0; row < 8; row++) { 
        for (let col = 0; col < 8; col++) { 
            const square = document.createElement("div"); 
            // Square color 
            // 
            if ((row + col) % 2 === 0) { 
                square.style.backgroundColor = "#f0d9b5"; 
            } else { 
                square.style.backgroundColor = "#b58863"; 
            } 
            // Square styling 
            // 
            square.style.display = "flex"; 
            square.style.justifyContent = "center"; 
            square.style.alignItems = "center"; 
            square.style.fontSize = "42px"; 
            square.style.cursor = "pointer"; 
            square.style.userSelect = "none"; 
            // Add chess piece 
            // 
            square.textContent = pieces[row][col]; 
            // Click event 
            square.addEventListener("click", function () {
                handleClick(row, col); 
            }); 
            board.appendChild(square); 
        } 
    } 
} 

function handleClick(row, col) { 
    if (selectedRow === null) { 
        const piece = pieces[row][col]; 
        if (piece === "♙" || piece === "♟") { 
            selectedRow = row; 
            selectedCol = col; 
            highlightMoves(row, col); 
        } 
    } 
    else { 
        if (isValidPawnMove(selectedRow, selectedCol, row, col)) { 
            pieces[row][col] = pieces[selectedRow][selectedCol]; 
            pieces[selectedRow][selectedCol] = ""; 
        } 
            selectedRow = null; 
            selectedCol = null; 
            createBoard(); 
    } 
} 

function isValidPawnMove(oldRow, oldCol, newRow, newCol) { 
    const pawn = pieces[oldRow][oldCol]; 
    if (pawn === "♙") { 
        if ( newCol === oldCol && newRow === oldRow - 1 && pieces[newRow][newCol] === "" ) { 
            return true; 
        } 
        if ( oldRow === 6 && newCol === oldCol && newRow === oldRow - 2 && pieces[oldRow - 1][oldCol] === "" && pieces[newRow][newCol] === "" ) { 
            return true; 
        } 
    } 

    if (pawn === "♟") { 
        if ( newCol === oldCol && newRow === oldRow + 1 && pieces[newRow][newCol] === "" ) { 
            return true; 
        } 
        if ( oldRow === 1 && newCol === oldCol && newRow === oldRow + 2 && pieces[oldRow + 1][oldCol] === "" && pieces[newRow][newCol] === "" ) { 
            return true; 
        } 
    } 
    return false; 
} 

function highlightMoves(row, col) { 
    const pawn = pieces[row][col];
    let nextRow; 
    if (pawn === "♙") { 
        nextRow = row - 1; 
    } else { 
        nextRow = row + 1; 
    } 

    const squareIndex = nextRow * 8 + col; 
    const squares = board.children; 

    if ( nextRow >= 0 && nextRow < 8 && pieces[nextRow][col] === "" ) { 
        squares[squareIndex].style.backgroundColor = "#90ee90"; 
    } 

    if ( pawn === "♙" && row === 6 && pieces[5][col] === "" && pieces[4][col] === "" ) { 
        squares[4 * 8 + col].style.backgroundColor = "#90ee90"; 
    } 
    if ( pawn === "♟" && row === 1 && pieces[2][col] === "" && pieces[3][col] === "" ) { 
        squares[3 * 8 + col].style.backgroundColor = "#90ee90"; 
    } 
} 

createBoard();