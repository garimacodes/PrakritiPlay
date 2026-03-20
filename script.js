// Track Eco Points
let ecoPoints = 150;
let facts = [
  "Recycling one aluminum can saves enough energy to power a TV for 3 hours!",
  "Turning off the tap while brushing can save 8 gallons of water a day.",
  "Every ton of recycled paper saves 17 trees.",
  "Carpooling reduces carbon footprint significantly!",
  "Planting one tree can absorb about 48 pounds of CO2 per year."
];

// Update Eco Points
function playGame(gameName, points) {
  alert(`You played ${gameName}! +${points} Eco-Points 🌱`);
  ecoPoints += points;
  document.getElementById("ecoPoints").innerText = `🌱 ${ecoPoints} Eco-Points`;
}

// Daily Challenge
document.getElementById("startChallenge").addEventListener("click", () => {
  alert("Daily Challenge Completed! 🎉 +50 Eco-Points");
  ecoPoints += 50;
  document.getElementById("ecoPoints").innerText = `🌱 ${ecoPoints} Eco-Points`;
});

// Random Facts
function newFact() {
  const random = Math.floor(Math.random() * facts.length);
  document.getElementById("fact").innerText = facts[random];
}
