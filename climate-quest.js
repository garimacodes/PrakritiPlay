const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreElem = document.getElementById('score');
const streakbar = document.getElementById('streakbar');
const xpFill = document.getElementById('xp-bar-fill');
const xpNum = document.getElementById('xp-num');
const returnBtn = document.getElementById('return-games-btn');

canvas.width = 600;
canvas.height = 400;

let score = 0;
let highScore = 0;
let streak = 0;
const streakBonus = 20;
const MAX_XP = 100;
let gameOver = false;
let gameStartTime = Date.now();
let gameSession = {
  startTime: Date.now(),
  bestStreak: 0,
  itemsCollected: 0
};

const player = { x: canvas.width / 2 - 35, y: canvas.height - 60, width: 70, height: 50, speed: 7 };

let items = [];
const itemTypes = [
  { emoji: '🌞', type: 'energy', points: 10 },
  { emoji: '☁️', type: 'pollution', points: -7 }
];

let powerups = [];

const keys = {};
document.addEventListener('keydown', e => keys[e.key] = true);
document.addEventListener('keyup', e => keys[e.key] = false);

// Load high score from leaderboard API
function loadHighScore() {
  if (window.PrakritiPlayAPI) {
    highScore = window.PrakritiPlayAPI.getUserScore('climate-quest');
    updateScoreDisplay();
  }
}

// Submit score to leaderboard
function submitScore() {
  if (window.PrakritiPlayAPI && score > 0) {
    const success = window.PrakritiPlayAPI.submitScore('climate-quest', score);
    if (success && score > highScore) {
      highScore = score;
      showNewHighScore();
    }
    
    // Also update eco-points based on performance
    const ecoPointsGain = Math.floor(score / 5) + (gameSession.bestStreak > 10 ? 25 : 0);
    if (ecoPointsGain > 0) {
      const currentEco = window.PrakritiPlayAPI.getUserScore('eco-points') || 150;
      window.PrakritiPlayAPI.submitScore('eco-points', currentEco + ecoPointsGain);
    }
  }
}

function showNewHighScore() {
  // Create celebration effect
  const celebration = document.createElement('div');
  celebration.innerHTML = '🎉 NEW HIGH SCORE! 🎉';
  celebration.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-family: 'Press Start 2P', monospace;
    font-size: 20px;
    color: #ffeb3b;
    text-shadow: 3px 3px 0 #333;
    z-index: 1000;
    animation: celebrationPulse 2s ease-in-out;
    pointer-events: none;
  `;
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes celebrationPulse {
      0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
      50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.8; }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(celebration);
  
  setTimeout(() => {
    document.body.removeChild(celebration);
    document.head.removeChild(style);
  }, 2000);
}

function spawnItem() {
  if (gameOver) return;
  const item = itemTypes[Math.floor(Math.random() * itemTypes.length)];
  items.push({ 
    x: Math.random() * (canvas.width - 40), 
    y: -40, 
    width: 40, 
    height: 40, 
    type: item.type, 
    emoji: item.emoji, 
    points: item.points 
  });
}

function spawnPowerup() {
  if (gameOver) return;
  const power = { 
    emoji: '💎', 
    x: Math.random() * (canvas.width - 30), 
    y: -30, 
    width: 30, 
    height: 30, 
    points: 20 
  };
  powerups.push(power);
}

function update() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Player movement
  if (keys['ArrowLeft'] && player.x > 0) player.x -= player.speed;
  if (keys['ArrowRight'] && player.x + player.width < canvas.width) player.x += player.speed;

  // Draw player
  ctx.fillStyle = '#ffdd00';
  ctx.shadowColor = '#ffff00';
  ctx.shadowBlur = 15;
  ctx.fillRect(player.x, player.y, player.width, player.height);
  ctx.shadowBlur = 0;

  // Update and draw items
  for (let i = items.length - 1; i >= 0; i--) {
    let it = items[i];
    it.y += 3;
    ctx.font = '36px "Press Start 2P"';
    ctx.shadowColor = it.type === 'energy' ? '#00ffff' : '#ff0000';
    ctx.shadowBlur = 12;
    ctx.fillText(it.emoji, it.x, it.y + 30);
    ctx.shadowBlur = 0;

    // Collision detection
    if (it.x < player.x + player.width && it.x + it.width > player.x && 
        it.y < player.y + player.height && it.y + it.height > player.y) {
      score += it.points;
      gameSession.itemsCollected++;
      
      if (it.points > 0) {
        streak++;
        gameSession.bestStreak = Math.max(gameSession.bestStreak, streak);
        // Bonus points for consecutive good items
        if (streak > 0 && streak % 5 === 0) {
          score += streakBonus;
        }
      } else {
        streak = 0;
      }
      items.splice(i, 1);
      updateScoreDisplay();
    } else if (it.y > canvas.height) {
      items.splice(i, 1);
    }
  }

  // Update and draw powerups
  for (let i = powerups.length - 1; i >= 0; i--) {
    let p = powerups[i];
    p.y += 2;
    ctx.shadowColor = '#ffff00';
    ctx.shadowBlur = 15;
    ctx.font = '32px "Press Start 2P"';
    ctx.fillText(p.emoji, p.x, p.y + 28);
    ctx.shadowBlur = 0;

    // Collision detection
    if (p.x < player.x + player.width && p.x + p.width > player.x && 
        p.y < player.y + player.height && p.y + p.height > player.y) {
      score += p.points;
      streak++;
      gameSession.bestStreak = Math.max(gameSession.bestStreak, streak);
      gameSession.itemsCollected++;
      powerups.splice(i, 1);
      updateScoreDisplay();
    } else if (p.y > canvas.height) {
      powerups.splice(i, 1);
    }
  }

  // Game over condition
  if (score >= MAX_XP) {
    gameOver = true;
    endGame();
  }

  requestAnimationFrame(update);
}

function updateScoreDisplay() {
  scoreElem.textContent = score;
  streakbar.textContent = streak > 1 ? `🔥 Streak: ${streak}` : '';
  const xp = Math.max(0, Math.min(MAX_XP, score));
  const percent = Math.round((xp / MAX_XP) * 100);
  xpFill.style.width = percent + '%';
  xpNum.textContent = `${xp} XP / ${MAX_XP} XP (Best: ${highScore})`;
}

function endGame() {
  const gameTime = Math.round((Date.now() - gameStartTime) / 1000);
  submitScore();
  
  setTimeout(() => {
    const currentUser = window.PrakritiPlayAPI ? window.PrakritiPlayAPI.getCurrentUser() : null;
    const message = currentUser ? 
      `🎉 Game Complete, ${currentUser}!\n\nFinal Score: ${score} XP\nTime Played: ${gameTime}s\nBest Streak: ${gameSession.bestStreak}\nItems Collected: ${gameSession.itemsCollected}\n\nYour score has been saved to the leaderboard!` :
      `🎉 Game Complete!\n\nFinal Score: ${score} XP\nTime Played: ${gameTime}s\nBest Streak: ${gameSession.bestStreak}\nItems Collected: ${gameSession.itemsCollected}\n\nLogin to save your score!`;
    alert(message);
  }, 500);
}

// Game controls and restart
function restartGame() {
  score = 0;
  streak = 0;
  gameOver = false;
  gameStartTime = Date.now();
  gameSession = {
    startTime: Date.now(),
    bestStreak: 0,
    itemsCollected: 0
  };
  items = [];
  powerups = [];
  player.x = canvas.width / 2 - 35;
  updateScoreDisplay();
}

// Initialize game
loadHighScore();
setInterval(spawnItem, 1000);
setInterval(spawnPowerup, 7000);
update();

// Event listeners
returnBtn.addEventListener('click', () => { 
  if (score > 0 && !gameOver) {
    submitScore();
  }
  window.location.href = 'games.html'; 
});

// Add restart functionality
document.addEventListener('keydown', (e) => {
  if (e.key === 'r' || e.key === 'R') {
    restartGame();
  } else if (e.key === 'Escape') {
    if (score > 0 && !gameOver) {
      submitScore();
    }
    window.location.href = 'games.html';
  } else if (e.key === 'l' || e.key === 'L') {
    // Quick leaderboard access
    window.location.href = 'leaderboard/leaderboard.html';
  }
});

// Auto-save score periodically during gameplay
setInterval(() => {
  if (!gameOver && score > 0) {
    submitScore();
  }
}, 15000); // Save every 15 seconds

// Show controls on game start
setTimeout(() => {
  if (!gameOver && window.PrakritiPlayAPI && !window.PrakritiPlayAPI.getCurrentUser()) {
    alert('💡 Tip: Login to save your scores to the leaderboard!\n\nControls:\n← → Arrow keys to move\nR to restart\nL to view leaderboard\nEsc to return to games');
  }
}, 2000);