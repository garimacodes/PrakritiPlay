// Elements
const itemsArea = document.getElementById('items-area');
const bins = document.querySelectorAll('.bin');
const scoreElem = document.getElementById('score');
const message = document.getElementById('message');
const streakbar = document.getElementById('streakbar');
const mascot = document.querySelector('.mascot-jump img');
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas.getContext('2d');
const xpBarFill = document.getElementById('xp-bar-fill');
const xpNum = document.getElementById('xp-num');
const returnGamesBtn = document.getElementById('return-games-btn');

// Game state
let score = 0;
let currentStreak = 0;
const streakBonus = 20;

// Items
const wasteItems = [
  { name: 'Plastic Bottle', type: 'plastic', emoji: '🥤' },
  { name: 'Banana Peel', type: 'compost', emoji: '🍌' },
  { name: 'Newspaper', type: 'paper', emoji: '📰' },
  { name: 'Aluminum Can', type: 'metal', emoji: '🥫' },
  { name: 'Cardboard Box', type: 'paper', emoji: '📦' },
  { name: 'Apple Core', type: 'compost', emoji: '🍎' },
  { name: 'Plastic Bag', type: 'plastic', emoji: '🛍️' },
  { name: 'Tin Can', type: 'metal', emoji: '🪙' },
  { name: 'Leaf', type: 'compost', emoji: '🍃' },
];

// ------------------
// XP Progress
// ------------------
let MAX_XP = 0; // will calculate dynamically

function showXPProgress(finalScore) {
  const percent = Math.min(100, Math.round((finalScore / MAX_XP) * 100));
  xpBarFill.style.width = percent + "%";
  xpNum.textContent = `${finalScore} XP / ${MAX_XP} XP`;

  // LEVEL UP animation when XP reaches max
  if (percent >= 100) {
    const levelUp = document.getElementById('level-up');
    levelUp.style.animation = 'levelUpAnimation 1.2s forwards';
    setTimeout(() => levelUp.style.animation = 'none', 1300);
  }
}

// Initialize XP at 0
showXPProgress(score);

returnGamesBtn.addEventListener('click', function() {
  window.location.href = 'games.html';
});

// ------------------
// Create Items
// ------------------
function createItem(item) {
  const div = document.createElement('div');
  div.classList.add('item');
  div.textContent = item.emoji;
  div.draggable = true;
  div.dataset.type = item.type;
  div.dataset.name = item.name;
  div.title = item.name;
  div.addEventListener('dragstart', dragStart);
  return div;
}

function loadItems() {
  itemsArea.innerHTML = '';
  const shuffledItems = wasteItems.sort(() => Math.random() - 0.5);
  const itemsThisRound = shuffledItems.slice(0, 4);
  itemsThisRound.forEach(item => itemsArea.appendChild(createItem(item)));

  // Dynamically calculate max XP for this round
  MAX_XP = itemsThisRound.length * 10; // each correct +10 XP
  showXPProgress(score); // update XP bar for new round

  message.textContent = '🎯 Drag items into the correct bins!';
}

// ------------------
// Drag & Drop
// ------------------
function dragStart(event) {
  event.dataTransfer.setData('text/plain', event.target.dataset.type);
  event.dataTransfer.setData('name', event.target.dataset.name);
  event.target.classList.add('dragging');
  setTimeout(() => event.target.classList.remove('dragging'), 700);
}

bins.forEach(bin => {
  bin.addEventListener('dragover', e => { e.preventDefault(); bin.classList.add('dragover'); });
  bin.addEventListener('dragleave', () => bin.classList.remove('dragover'));
  bin.addEventListener('drop', e => {
    e.preventDefault();
    bin.classList.remove('dragover');
    const draggedType = e.dataTransfer.getData('text/plain');
    const draggedName = e.dataTransfer.getData('name');
    const draggedElem = document.querySelector(`.item[data-name="${draggedName}"]`);

    if(draggedType === bin.dataset.bin) {
      score += 10;
      currentStreak++;
      scoreElem.textContent = score;
      showXPProgress(score); // ✅ update XP bar
      streakbar.textContent = currentStreak > 1 ? `🔥 Streak: ${currentStreak}` : '';
      
      if(mascot) {
        mascot.style.animation = 'mascotBounce 0.3s 2 alternate';
        setTimeout(() => mascot.style.animation = '', 600);
      }

      if(currentStreak % 5 === 0) {
        score += streakBonus;
        scoreElem.textContent = score;
        showXPProgress(score); // update XP bar after bonus
        message.textContent = `🎉 Epic! 5-in-row bonus! +${streakBonus} points!`;
        launchConfetti();
      } else {
        message.textContent = `✅ Correct! +10 points.`;
      }

      if(draggedElem) draggedElem.remove();
      if(itemsArea.children.length === 0) setTimeout(loadItems, 900);
    } else {
      score -= 7;
      scoreElem.textContent = score;
      showXPProgress(score); // update XP bar
      message.textContent = `🚫 Oops! Try again! -7 points.`;
      currentStreak = 0;
      streakbar.textContent = '';
      if(mascot) {
        mascot.style.filter = 'grayscale(1)';
        setTimeout(() => mascot.style.filter = '', 700);
      }
    }
  });
});

// ------------------
// Confetti
// ------------------
let confettiActive = false;
function launchConfetti() {
  if(confettiActive) return;
  confettiActive = true;
  const c = confettiCanvas;
  const ctx = confettiCtx;
  c.width = window.innerWidth;
  c.height = window.innerHeight;
  let confetti = [];
  for(let i=0;i<120;i++) {
    confetti.push({
      x: Math.random()*c.width,
      y: Math.random()*c.height,
      r: Math.random()*6+4,
      d: Math.random()*2+2,
      color: `hsl(${Math.random()*360},95%,65%)`,
      tilt: Math.random()*12-6
    });
  }
  let angle=0, tiltAngle=0;
  function draw() {
    ctx.clearRect(0,0,c.width,c.height);
    for(let i=0;i<confetti.length;i++) {
      const conf = confetti[i];
      ctx.beginPath();
      ctx.lineWidth = conf.r;
      ctx.strokeStyle = conf.color;
      ctx.moveTo(conf.x + conf.tilt + conf.r/3, conf.y);
      ctx.lineTo(conf.x + conf.tilt, conf.y + conf.tilt + conf.r/3);
      ctx.stroke();
    }
    update();
  }
  function update() {
    angle += 0.02;
    tiltAngle += 0.04;
    for(let i=0;i<confetti.length;i++){
      const conf = confetti[i];
      conf.y += Math.cos(angle+i) + conf.d + 0.4;
      conf.x += Math.sin(angle);
      conf.tilt = Math.sin(tiltAngle - i/3)*15;
      if(conf.x>c.width+20 || conf.x<-20 || conf.y>c.height){
        conf.x=Math.random()*c.width;
        conf.y=-10;
      }
    }
  }
  let confettiInterval = setInterval(draw,16);
  setTimeout(() => { clearInterval(confettiInterval); confettiActive=false; ctx.clearRect(0,0,c.width,c.height); }, 2000);
}

// ------------------
// Load initial items
// ------------------
loadItems();
