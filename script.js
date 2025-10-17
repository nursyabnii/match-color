// --- ELEMEN HTML ---
const levelDisplay = document.getElementById('level-display');
const messageDisplay = document.getElementById('message-display');
const gameBoard = document.getElementById('game-board');
const colorPads = document.querySelectorAll('.color-pad');
const startButton = document.getElementById('start-button');
const highScoreDisplay = document.getElementById('high-score-display'); // BARU

// --- ELEMEN SUARA --- (BARU)
const sounds = {
    green: document.getElementById('sound-green'),
    red: document.getElementById('sound-red'),
    yellow: document.getElementById('sound-yellow'),
    blue: document.getElementById('sound-blue'),
    error: document.getElementById('sound-error')
};

// --- VARIABEL GAME ---
const colors = ['green', 'red', 'yellow', 'blue'];
let gameSequence = [];
let playerSequence = [];
let level = 0;
let highScore = 0; // BARU
let canPlayerClick = false;

// --- FUNGSI UTAMA GAME ---

function startGame() {
    level = 0;
    gameSequence = [];
    startButton.textContent = 'Reset Game';
    nextLevel();
}

function nextLevel() {
    playerSequence = [];
    level++;
    levelDisplay.textContent = level;
    messageDisplay.textContent = 'Perhatikan urutannya...';

    const nextColor = colors[Math.floor(Math.random() * colors.length)];
    gameSequence.push(nextColor);

    playSequence();
}

async function playSequence() {
    canPlayerClick = false;
    togglePadsActive(false);
    await sleep(1000);

    for (const color of gameSequence) {
        const pad = document.querySelector(`.color-pad[data-color="${color}"]`);
        await sleep(300);
        await lightUpPad(pad); // lightUpPad sekarang async
        await sleep(300);
    }

    canPlayerClick = true;
    togglePadsActive(true);
    messageDisplay.textContent = 'Giliranmu! Ulangi urutannya.';
}

function handlePadClick(event) {
    if (!canPlayerClick) return;

    const clickedColor = event.target.dataset.color;
    playerSequence.push(clickedColor);

    lightUpPad(event.target); // Nyalakan & bunyikan suara pad yang diklik

    const lastIndex = playerSequence.length - 1;
    if (playerSequence[lastIndex] !== gameSequence[lastIndex]) {
        playSound('error'); // Mainkan suara error
        gameOver();
        return;
    }

    if (playerSequence.length === gameSequence.length) {
        canPlayerClick = false; // Mencegah klik ganda
        messageDisplay.textContent = 'Benar! Bersiap untuk level berikutnya.';
        setTimeout(nextLevel, 1500);
    }
}

function gameOver() {
    const finalScore = level - 1;
    updateHighScore(finalScore); // Cek dan update high score
    messageDisplay.textContent = `Salah! Kamu mencapai level ${level}. Tekan "Mulai Lagi".`;
    startButton.textContent = 'Mulai Lagi';
    canPlayerClick = false;
    togglePadsActive(false);
}


// --- FUNGSI BANTUAN ---

// (FUNGSI BARU) - Memainkan suara
function playSound(color) {
    const sound = sounds[color];
    if (sound) {
        sound.currentTime = 0; // Mengulang suara dari awal jika diklik cepat
        sound.play();
    }
}

async function lightUpPad(pad) {
    const color = pad.dataset.color;
    playSound(color); // Mainkan suara sesuai warna
    pad.classList.add('lit');
    await sleep(400);
    pad.classList.remove('lit');
}

function togglePadsActive(isActive) {
    if (isActive) {
        gameBoard.style.pointerEvents = 'auto';
        colorPads.forEach(pad => pad.classList.add('active'));
    } else {
        gameBoard.style.pointerEvents = 'none';
        colorPads.forEach(pad => pad.classList.remove('active'));
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// --- FUNGSI HIGH SCORE --- (BARU)

// (FUNGSI BARU) - Memuat high score dari penyimpanan lokal browser
function loadHighScore() {
    const storedHighScore = localStorage.getItem('colorPatternHighScore');
    if (storedHighScore) {
        highScore = parseInt(storedHighScore, 10);
    } else {
        highScore = 0;
    }
    highScoreDisplay.textContent = highScore;
}

// (FUNGSI BARU) - Memperbarui high score jika perlu
function updateHighScore(currentScore) {
    if (currentScore > highScore) {
        highScore = currentScore;
        localStorage.setItem('colorPatternHighScore', highScore);
        highScoreDisplay.textContent = highScore;
        // Beri pesan khusus jika rekor baru
        messageDisplay.textContent = `Rekor Baru! Kamu mencapai level ${level}. Main lagi?`;
    }
}


// --- EVENT LISTENERS & INISIALISASI ---
startButton.addEventListener('click', startGame);
colorPads.forEach(pad => pad.addEventListener('click', handlePadClick));

// (BARU) - Muat high score saat halaman pertama kali dibuka
document.addEventListener('DOMContentLoaded', loadHighScore);