const turtle = document.getElementById("turtle");
const factBubble = document.getElementById("factBubble");
const factText = document.getElementById("factText");
const journalList = document.getElementById("journalList");

// Fun eco-facts
const facts = [
  "🌍 Save the Planet!",
  "🌱 Trees clean the air!",
  "💧 Every drop counts!",
  "♻️ Reduce, Reuse, Recycle!",
  "🌞 Solar > Fossil fuels!",
  "🐝 Bees keep us alive!",
  "🦖 Extinction is forever!",
  "🚲 Biking > Driving!"
];

let bubbleX = Math.random() * window.innerWidth;
let bubbleY = Math.random() * window.innerHeight;
let dx = (Math.random() - 0.5) * 4;
let dy = (Math.random() - 0.5) * 4;

// Move bubble around screen
function moveBubble() {
  if (factBubble.style.display === "block") {
    bubbleX += dx;
    bubbleY += dy;

    if (bubbleX < 0 || bubbleX > window.innerWidth - factBubble.offsetWidth) dx = -dx;
    if (bubbleY < 0 || bubbleY > window.innerHeight - factBubble.offsetHeight) dy = -dy;

    factBubble.style.left = bubbleX + "px";
    factBubble.style.top = bubbleY + "px";
  }
  requestAnimationFrame(moveBubble);
}
moveBubble();

// Show bubble on turtle click
turtle.addEventListener("click", () => {
  const fact = facts[Math.floor(Math.random() * facts.length)];
  factText.textContent = fact;

  bubbleX = Math.random() * (window.innerWidth - factBubble.offsetWidth);
  bubbleY = Math.random() * (window.innerHeight - factBubble.offsetHeight);
  factBubble.style.left = bubbleX + "px";
  factBubble.style.top = bubbleY + "px";
  factBubble.style.display = "block";

  setTimeout(() => { factBubble.style.display = "none"; }, 6000);
});

// Click bubble to add to journal
factBubble.addEventListener("click", () => {
  const text = factText.textContent;

  if (![...journalList.children].some(li => li.textContent === text)) {
    const li = document.createElement("li");
    li.textContent = text;
    li.style.animationDelay = `${journalList.children.length * 0.2}s`;
    li.addEventListener("click", () => { alert("More info coming soon!"); });
    journalList.appendChild(li);
  }
  factBubble.style.display = "none";
});

// Floating leaves
for (let i = 0; i < 8; i++) {
  const leaf = document.createElement("div");
  leaf.className = "leaf";
  leaf.style.top = Math.random() * window.innerHeight + "px";
  leaf.style.left = Math.random() * window.innerWidth + "px";
  leaf.style.animationDuration = 4 + Math.random() * 3 + "s";
  document.body.appendChild(leaf);
}



// Screen-wide leaves (right-heavy)
for (let i = 0; i < 15; i++) {
  const leaf = document.createElement("div");
  leaf.className = "screen-leaf";
  leaf.style.top = Math.random() * window.innerHeight + "px";
  // bias leaves toward right side
  leaf.style.left = (window.innerWidth * 0.5 + Math.random() * window.innerWidth * 0.5) + "px";
  leaf.style.animationDuration = 4 + Math.random() * 4 + "s";
  document.body.appendChild(leaf);
}