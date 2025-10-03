// =====================
// 1️⃣ Enter Button & Music
// =====================
document.getElementById('enter-btn').addEventListener('click', () => {
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';

    // Play background music
    const music = document.getElementById('music');
    music.play();
});

// =====================
// 2️⃣ Floating Hearts Animation (background hearts)
// =====================
const createHeart = () => {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (2 + Math.random() * 3) + 's';
    heart.style.fontSize = (20 + Math.random() * 30) + 'px';
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 300);

// =====================
// 3️⃣ Floating Sparkles
// =====================
const createSparkle = () => {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + 'vw';
    sparkle.style.top = Math.random() * 100 + 'vh';
    sparkle.style.width = 5 + Math.random() * 5 + 'px';
    sparkle.style.height = sparkle.style.width;
    document.body.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 3000);
}
setInterval(createSparkle, 200);

// =====================
// 4️⃣ Heart-Catching Game
// =====================
const canvas = document.getElementById('heart-game');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
let score = 0;

// Player (pink circle)
const player = {
    x: canvas.width / 2 - 15,
    y: canvas.height - 30,
    width: 30,
    height: 30,
    speed: 7,
    dx: 0
};

// Falling hearts
const hearts = [];
function createHeartGame() {
    const x = Math.random() * (canvas.width - 20);
    hearts.push({ x: x, y: -20, size: 20, speed: 2 + Math.random() * 3 });
}

// Draw player
function drawPlayer() {
    ctx.fillStyle = '#ff66cc';
    ctx.beginPath();
    ctx.arc(player.x + player.width / 2, player.y + player.height / 2, player.width / 2, 0, Math.PI * 2);
    ctx.fill();
}

// Draw hearts
function drawHearts() {
    hearts.forEach(h => {
        ctx.fillStyle = '#ff3399';
        ctx.beginPath();
        ctx.moveTo(h.x, h.y);
        ctx.bezierCurveTo(h.x, h.y - h.size/2, h.x + h.size, h.y - h.size/2, h.x + h.size, h.y);
        ctx.bezierCurveTo(h.x + h.size, h.y + h.size/2, h.x, h.y + h.size, h.x + h.size/2, h.y + h.size*1.5);
        ctx.bezierCurveTo(h.x + h.size/2, h.y + h.size, h.x, h.y + h.size, h.x, h.y);
        ctx.fill();
    });
}

// Update game
function updateGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    hearts.forEach((h, index) => {
        h.y += h.speed;

        // Collision with player
        if (
            h.x < player.x + player.width &&
            h.x + h.size > player.x &&
            h.y < player.y + player.height &&
            h.y + h.size > player.y
        ) {
            score++;
            scoreDisplay.textContent = score;

            // Cute popup
            const popup = document.createElement('div');
            popup.textContent = '💖';
            popup.style.position = 'absolute';
            popup.style.left = (h.x + canvas.offsetLeft) + 'px';
            popup.style.top = (h.y + canvas.offsetTop) + 'px';
            popup.style.fontSize = '20px';
            document.body.appendChild(popup);
            setTimeout(() => popup.remove(), 800);

            hearts.splice(index, 1);
        }

        if (h.y > canvas.height) hearts.splice(index, 1);
    });

    drawPlayer();
    drawHearts();
    requestAnimationFrame(updateGame);
}

// Move player
function movePlayer() {
    player.x += player.dx;
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
}

// Key events
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') player.dx = -player.speed;
    if (e.key === 'ArrowRight') player.dx = player.speed;
});

document.addEventListener('keyup', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') player.dx = 0;
});

// Start game
setInterval(createHeartGame, 800); // spawn heart every 0.8s
function gameLoop() {
    movePlayer();
    updateGame();
}
gameLoop();
setInterval(gameLoop, 1000/60); // 60 FPS
