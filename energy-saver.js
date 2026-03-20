// ------------------------------
// Elements
// ------------------------------
const applianceContainer = document.getElementById('appliance-container');
const scoreElem = document.getElementById('score');
const energyElem = document.getElementById('energy-usage');
const tooltip = document.getElementById('tooltip');

const levelModal = document.getElementById('level-modal');
const levelFact = document.getElementById('level-fact');
const nextLevelBtn = document.getElementById('next-level-btn');

const quizModal = document.getElementById('quiz-modal');
const quizQuestion = document.getElementById('quiz-question');
const quizOptions = document.getElementById('quiz-options');

const summaryModal = document.getElementById('summary-modal');
const summaryText = document.getElementById('summary-text');
const restartBtn = document.getElementById('restart-btn');

const returnBtn = document.getElementById('return-games-btn');

// ------------------------------
// Game state
// ------------------------------
let score = 0;
let energy = 0;
let level = 1;
let appliances = [];
const maxLevels = 3;

// Appliance data
const applianceList = [
  {name:'💡 Light', usage:5, fact:'Lights use ~60W per hour. Turning them off saves energy!'},
  {name:'📺 TV', usage:15, fact:'TVs consume energy even on standby. Unplug to save!'},
  {name:'🖥️ Computer', usage:20, fact:'PCs use energy continuously. Shut down when not in use!'},
  {name:'❄️ AC', usage:30, fact:'Air conditioners are high energy users!'},
  {name:'🔥 Heater', usage:25, fact:'Heaters consume a lot of electricity!'},
];

// ------------------------------
// Initialize appliances
// ------------------------------
function spawnAppliances() {
  applianceContainer.innerHTML='';
  appliances = [];
  applianceList.forEach((a,i)=>{
    const div = document.createElement('div');
    div.className='appliance';
   div.innerHTML = `${a.name.split(' ')[0]} <span class="appliance-name">${a.name}</span>`;
    div.dataset.usage = a.usage;
    div.dataset.fact = a.fact;
    div.dataset.active = 'true';
    applianceContainer.appendChild(div);
    appliances.push(div);

    // Click event to toggle
    div.addEventListener('click', ()=>toggleAppliance(div));
    div.addEventListener('mouseenter', (e)=>showTooltip(e,a.fact));
    div.addEventListener('mouseleave', hideTooltip);
  });
}

// ------------------------------
// Tooltip functions
// ------------------------------
function showTooltip(e,text){
  tooltip.textContent=text;
  tooltip.style.left = e.pageX + 10 + 'px';
  tooltip.style.top = e.pageY + 10 + 'px';
  tooltip.style.opacity = 1;
}
function hideTooltip(){
  tooltip.style.opacity = 0;
}

// ------------------------------
// Toggle appliance
// ------------------------------
function toggleAppliance(appliance){
  if(appliance.dataset.active==='true'){
    appliance.dataset.active='false';
    appliance.style.opacity=0.4;
    energy += parseInt(appliance.dataset.usage);
    score += 10;
  } else {
    appliance.dataset.active='true';
    appliance.style.opacity=1;
    energy -= parseInt(appliance.dataset.usage);
    score -= 10;
  }
  updateUI();

  // Check if level completed
  if(levelCompleted()) showLevelModal();
}

// ------------------------------
// Update score & energy
// ------------------------------
function updateUI(){
  scoreElem.textContent=score;
  energyElem.textContent=energy+'%';
}

// ------------------------------
// Level logic
// ------------------------------
function levelCompleted(){
  // Example: finish when energy <=50%
  return energy >= 50 && level < maxLevels;
}

function showLevelModal(){
  levelFact.textContent=`🌟 Great job! You completed Level ${level}.\nTip: Save energy by turning off unused appliances!`;
  levelModal.style.display='flex';
}

nextLevelBtn.addEventListener('click', ()=>{
  level++;
  energy = 0;
  spawnAppliances();
  levelModal.style.display='none';
  updateUI();
});

// ------------------------------
// Summary
// ------------------------------
function showSummary(){
  summaryText.textContent=`Your final score: ${score} XP\nTotal energy saved: ${Math.max(0,100-energy)}%`;
  summaryModal.style.display='flex';
}

restartBtn.addEventListener('click', ()=>{
  summaryModal.style.display='none';
  score = 0;
  energy = 0;
  level = 1;
  spawnAppliances();
  updateUI();
});

// ------------------------------
// Return to games
// ------------------------------
returnBtn.addEventListener('click', ()=>{ window.location.href='games.html'; });

// ------------------------------
// Spawn decorative energy stars
// ------------------------------
function spawnStars(){
  for(let i=0;i<30;i++){
    const star = document.createElement('div');
    star.className='energy-star';
    star.textContent='✨';
    star.style.left=Math.random()*window.innerWidth+'px';
    star.style.top=Math.random()*window.innerHeight+'px';
    star.style.animationDuration = 2 + Math.random()*3 + 's';
    document.body.appendChild(star);
  }
}
spawnStars();

// ------------------------------
// Init game
// ------------------------------
spawnAppliances();
updateUI();
