// ------------------------------
// Elements
// ------------------------------
const reefGrid = document.getElementById('reef-grid');
const fallingContainer = document.getElementById('falling-corals');
const scoreElem = document.getElementById('score');
const streakbar = document.getElementById('streakbar');
const xpFill = document.getElementById('xp-bar-fill');
const xpNum = document.getElementById('xp-num');
const returnBtn = document.getElementById('return-games-btn');
const cleanTrashBtn = document.getElementById('clean-trash-btn');
const badge = document.getElementById('clean-uses-badge');

// ------------------------------
// Game State
// ------------------------------
const MAX_XP = 100;
let score = 0, streak = 0;
const streakBonus = 20;

const rows = 4;
const cols = 4;
let reefState = Array.from({length: rows}, () => Array(cols).fill(null));

const corals = [
  {emoji:'🪸', color:'#ff7f50'},
  {emoji:'🟣', color:'#aa66ff'},
  {emoji:'🟢', color:'#33ff77'},
  {emoji:'🟡', color:'#ffff33'},
];

const trashEmojis = ['🗑','🥤','🧴'];

// ------------------------------
// Reef Grid Setup
// ------------------------------
for(let r=0; r<rows; r++){
  for(let c=0; c<cols; c++){
    const cell = document.createElement('div');
    cell.className='reef-cell';
    cell.dataset.filled='false';
    cell.dataset.row = r;
    cell.dataset.col = c;
    cell.style.border='2px dashed #00ffff';
    cell.style.borderRadius='6px';
    cell.addEventListener('dragover', e=>e.preventDefault());
    cell.addEventListener('drop', handleDrop);
    reefGrid.appendChild(cell);
  }
}

// ------------------------------
// Trash Spawner
// ------------------------------
function spawnTrash(){
  const emptyCells = [];
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      if(reefState[r][c]===null){
        emptyCells.push({r,c});
      }
    }
  }
  if(emptyCells.length===0) return;

  const {r,c} = emptyCells[Math.floor(Math.random()*emptyCells.length)];
  const trash = trashEmojis[Math.floor(Math.random()*trashEmojis.length)];
  const cell = reefGrid.querySelector(`.reef-cell[data-row='${r}'][data-col='${c}']`);
  reefState[r][c]='trash';
  cell.innerHTML=trash;
  cell.style.backgroundColor='rgba(128,128,128,0.5)';
  cell.dataset.filled='true';
}
setInterval(spawnTrash, 5000);

// ------------------------------
// Handle Coral Drop
// ------------------------------
function handleDrop(e){
  e.preventDefault();
  const coralEmoji = e.dataTransfer.getData('text');
  const coralColor = e.dataTransfer.getData('color');
  const row = parseInt(this.dataset.row);
  const col = parseInt(this.dataset.col);

  if(this.dataset.filled==='false'){
    this.innerHTML = coralEmoji;
    this.style.backgroundColor = coralColor;
    this.dataset.filled = 'true';
    reefState[row][col] = coralEmoji;

    const positions = findCorals(coralEmoji);
    if(positions.length >= 4){
      updateScore(true, positions.length);

      // Reset first 4 corals
      positions.slice(0,4).forEach(pos=>{
        const cell = reefGrid.querySelector(`.reef-cell[data-row='${pos.r}'][data-col='${pos.c}']`);
        cell.innerHTML = '';
        cell.style.backgroundColor = '';
        cell.dataset.filled = 'false';
        reefState[pos.r][pos.c] = null;
      });

    } else {
      updateScore(false);
    }

    spawnFallingCoral();
  } else if(reefState[row][col]==='trash'){
    alert('This cell has trash! Wait or remove it!');
  }
}

// ------------------------------
// Spawn Falling Coral
// ------------------------------
function spawnFallingCoral(){
  fallingContainer.innerHTML='';
  const coral = corals[Math.floor(Math.random()*corals.length)];
  const div = document.createElement('div');
  div.className='coral';
  div.textContent=coral.emoji;
  div.style.backgroundColor=coral.color;
  div.draggable=true;
  div.addEventListener('dragstart', e=>{
    e.dataTransfer.setData('text', coral.emoji);
    e.dataTransfer.setData('color', coral.color);
  });
  fallingContainer.appendChild(div);
}
spawnFallingCoral();

// ------------------------------
// Find all corals of a type
// ------------------------------
function findCorals(type){
  const positions = [];
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      if(reefState[r][c] === type) positions.push({r,c});
    }
  }
  return positions;
}

// ------------------------------
// Score & XP Update
// ------------------------------
function updateScore(clusterCompleted=false, clusterSize=0){
  if(clusterCompleted){
    let points = clusterSize*10;
    score += points;
    streak++;
    streakbar.textContent = streak>0?`🔥 Streak: ${streak}`:'';
    if(streak%5===0) score += streakBonus;
  } else {
    streak=0;
    streakbar.textContent='';
  }
  scoreElem.textContent = score;
  const xp = Math.min(score, MAX_XP);
  const percent = Math.round((xp/MAX_XP)*100);
  xpFill.style.width = percent+'%';
  xpNum.textContent=`${xp} XP / ${MAX_XP} XP`;
}

// ------------------------------
// Clean Trash Button
// ------------------------------
let cleanUses = 3;
cleanTrashBtn.addEventListener('click', ()=>{
  if(cleanUses <=0) { alert('🚫 No cleaning tools left!'); return; }
  let cleaned = 0;
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      if(reefState[r][c]==='trash'){
        const cell = reefGrid.querySelector(`.reef-cell[data-row='${r}'][data-col='${c}']`);
        cell.innerHTML=''; cell.style.backgroundColor=''; cell.dataset.filled='false'; reefState[r][c]=null;
        cleaned++;
      }
    }
  }
  cleanUses--;
  badge.textContent = `Uses left: ${cleanUses}`;
  if(cleaned>0){ streak=0; streakbar.textContent=''; alert(`🧹 You cleaned ${cleaned} trash item(s)!`);}
  if(cleanUses===0){ cleanTrashBtn.disabled=true; cleanTrashBtn.style.opacity=0.5;}
});

// ------------------------------
// Return to Games
// ------------------------------
returnBtn.addEventListener('click', ()=>{ window.location.href='games.html'; });

// ------------------------------
// Modal & Start Game
// ------------------------------
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('instructions-modal');
  const startBtn = document.getElementById('start-game-btn');

  reefGrid.style.pointerEvents='none';
  fallingContainer.style.pointerEvents='none';
  cleanTrashBtn.disabled=true;

  startBtn.addEventListener('click', ()=>{
    modal.style.transition='opacity 0.5s ease';
    modal.style.opacity='0';
    setTimeout(()=>{ modal.style.display='none'; }, 500);
    reefGrid.style.pointerEvents='auto';
    fallingContainer.style.pointerEvents='auto';
    cleanTrashBtn.disabled=false;
  });
});

// ------------------------------
// Ocean Decorations: Jellyfish, Small Fish, Seashells
// ------------------------------
const oceanEmojis = {
  jellyfish: '🪼',
  fish: ['🐠','🐟','🐡','🦀','🦑'],
  seashell: ['🐚','🦪']
};

// Function to spawn jellyfish
function spawnJellyfish() {
  const jelly = document.createElement('div');
  jelly.className = 'jellyfish';
  jelly.textContent = oceanEmojis.jellyfish;
  jelly.style.left = Math.random() * window.innerWidth + 'px';
  jelly.style.top = window.innerHeight + 50 + 'px';
  const size = 24 + Math.random() * 20;
  jelly.style.fontSize = size + 'px';
  jelly.style.opacity = 0.6 + Math.random() * 0.4;

  const duration = 8 + Math.random() * 6; // float up duration
  jelly.style.transition = `transform ${duration}s linear`;
  document.body.appendChild(jelly);

  setTimeout(() => {
    jelly.style.transform = `translateY(-${window.innerHeight + 100}px)`;
  }, 50);

  setTimeout(() => jelly.remove(), duration * 1000);
}

// Function to spawn small fish
function spawnSmallFish() {
  const f = document.createElement('div');
  f.className = 'fish';
  const emoji = oceanEmojis.fish[Math.floor(Math.random() * oceanEmojis.fish.length)];
  f.textContent = emoji;
  f.style.top = Math.random() * window.innerHeight + 'px';
  f.style.left = '-50px';
  const duration = 6 + Math.random() * 8;
  f.style.animationDuration = duration + 's';
  document.body.appendChild(f);
  setTimeout(() => f.remove(), duration * 1000);
}

// Function to spawn seashells
function spawnSeashell() {
  const s = document.createElement('div');
  s.className = 'seashell';
  const emoji = oceanEmojis.seashell[Math.floor(Math.random() * oceanEmojis.seashell.length)];
  s.textContent = emoji;
  s.style.left = Math.random() * window.innerWidth + 'px';
  s.style.top = window.innerHeight + 30 + 'px';
  const size = 16 + Math.random() * 18;
  s.style.fontSize = size + 'px';
  s.style.opacity = 0.7 + Math.random() * 0.3;

  const duration = 10 + Math.random() * 8; // float up duration
  s.style.transition = `transform ${duration}s linear`;
  document.body.appendChild(s);

  setTimeout(() => {
    s.style.transform = `translateY(-${window.innerHeight + 50}px)`;
  }, 50);

  setTimeout(() => s.remove(), duration * 1000);
}

// ------------------------------
// Spawn Decorations Periodically
// ------------------------------
setInterval(spawnJellyfish, 4000); // every 4 sec
setInterval(spawnSmallFish, 1500); // every 1.5 sec
setInterval(spawnSeashell, 5000); // every 5 sec
