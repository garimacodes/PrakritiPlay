const forestArea = document.getElementById("forestArea");
const xpBar = document.getElementById("xpBar");
const buttons = document.querySelectorAll(".tree-btn");

let xp = 0;

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const treeType = btn.dataset.tree;
    plantTree(treeType);
  });
});

function plantTree(type){
  const tree = document.createElement("div");
  tree.classList.add("tree");
  if(type==="oak") tree.textContent = "🌳";
  else if(type==="pine") tree.textContent = "🌲";
  else if(type==="flower") tree.textContent = "🌸";

  forestArea.appendChild(tree);

  // Animate growth
  tree.style.animation = "grow 0.8s forwards";

  // Add XP
  xp += 10;
  if(xp>100) xp=100;
  xpBar.style.width = xp + "%";

  // Spark effect
  createSpark(tree);
}

// Spark particle
function createSpark(tree){
  const spark = document.createElement("span");
  spark.classList.add("spark");
  spark.textContent = "✨";
  tree.appendChild(spark);
  setTimeout(()=> tree.removeChild(spark),800);
}const floatingContainer = document.querySelector(".floating-elements");

function createFloatingElement() {
  const elemTypes = ["✨", "🍃", "🌟", "🪄"];
  const elem = document.createElement("div");
  elem.classList.add("floating");
  elem.textContent = elemTypes[Math.floor(Math.random()*elemTypes.length)];

  // Random starting position
  elem.style.top = Math.random() * window.innerHeight + "px";
  elem.style.left = Math.random() * window.innerWidth + "px";

  // Random animation duration
  const duration = 5 + Math.random() * 5; // 5-10 seconds
  elem.style.animationDuration = duration + "s";

  floatingContainer.appendChild(elem);

  // Remove element after animation
  setTimeout(() => {
    if(floatingContainer.contains(elem)) floatingContainer.removeChild(elem);
  }, duration*1000);
}

// Create floating elements continuously
setInterval(createFloatingElement, 500);

const energyBar = document.getElementById("energyBar");
let energy = 100;

// Reduce energy over time
setInterval(() => {
  energy -= 1;
  if (energy < 0) energy = 0;
  energyBar.style.width = energy + "%";
}, 3000);

// Reduce energy when planting tree
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    if(energy < 10) return; // not enough energy
    energy -= 10;
    energyBar.style.width = energy + "%";
    startTreeGrowth(btn.dataset.tree);
  });
});
function updateEnergyBar() {
  energyBar.style.width = energy + "%";

  if (energy > 50) energyBar.style.background = "linear-gradient(90deg,#00ffaa,#00ffcc)";
  else if (energy > 25) energyBar.style.background = "linear-gradient(90deg,#ffaa00,#ffcc00)";
  else energyBar.style.background = "linear-gradient(90deg,#ff3300,#ff0000)";
}
const backBtn = document.getElementById("backBtn");

backBtn.addEventListener("click", () => {
  // Option 1: go to a separate games page
  window.location.href = "games.html";

  // Option 2 (if everything is single-page): hide forest section & show games menu
  // document.querySelector(".game-container").style.display = "none";
  // document.querySelector(".main-games-menu").style.display = "block";
});
