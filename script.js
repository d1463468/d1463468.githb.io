const BOARD_SIZE = 15;
const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');

let board = [];
let currentPlayer = 1; // 1代表黑棋, 2代表白棋
let isGameOver = false;

// 檢查勝利方向: [水平, 垂直, 右下斜, 左下斜]
const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1]
];

function initGame() {
    // 清空棋盤DOM
    boardElement.innerHTML = '';
    
    // 初始化二維陣列（0代表空）
    board = Array.from({length: BOARD_SIZE}, () => Array(BOARD_SIZE).fill(0));
    
    currentPlayer = 1; // 黑棋先手
    isGameOver = false;
    updateStatus();

    // 建立棋盤UI
    for (let r = 0; r < BOARD_SIZE; r++) {
        for (let c = 0; c < BOARD_SIZE; c++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.r = r;
            cell.dataset.c = c;
            
            // 點擊事件
            cell.addEventListener('click', () => handleCellClick(r, c));
            
            boardElement.appendChild(cell);
        }
    }
}

function handleCellClick(r, c) {
    // 如果遊戲已結束或該格子已經有棋子，就忽略點擊
    if (isGameOver || board[r][c] !== 0) return;

    // 更新資料狀態
    board[r][c] = currentPlayer;
    
    // 更新UI
    const cellIndex = r * BOARD_SIZE + c;
    const cellElement = boardElement.children[cellIndex];

    const piece = document.createElement('div');
    piece.className = 'piece ' + (currentPlayer === 1 ? 'black' : 'white');
    cellElement.appendChild(piece);

    // 檢查是否獲勝
    if (checkWin(r, c, currentPlayer)) {
        isGameOver = true;
        updateStatus(true);
        return;
    }

    // 切換玩家
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateStatus();
}

function checkWin(r, c, player) {
    // 遍歷四個方向
    for (const [dr, dc] of dirs) {
        let count = 1; // 包含自己，預設為1
        
        // 往正方向檢查
        let nr = r + dr;
        let nc = c + dc;
        while (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && board[nr][nc] === player) {
            count++;
            nr += dr;
            nc += dc;
        }
        
        // 往反方向檢查
        nr = r - dr;
        nc = c - dc;
        while (nr >= 0 && nr < BOARD_SIZE && nc >= 0 && nc < BOARD_SIZE && board[nr][nc] === player) {
            count++;
            nr -= dr;
            nc -= dc;
        }

        // 如果連線大於等於5，判定獲勝
        if (count >= 5) {
            return true;
        }
    }
    return false;
}

function updateStatus(win = false) {
    if (win) {
        statusElement.textContent = currentPlayer === 1 ? '🏆 黑子獲勝！' : '🏆 白子獲勝！';
        statusElement.className = 'win';
    } else {
        statusElement.textContent = currentPlayer === 1 ? '目前輪到：● 黑子' : '目前輪到：○ 白子';
        statusElement.className = currentPlayer === 1 ? 'black-turn' : 'white-turn';
    }
}

// 綁定重新開始按鈕
restartBtn.addEventListener('click', initGame);

// 網頁載入後立即初始化遊戲
initGame();
