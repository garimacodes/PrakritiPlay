// Floating stars and turtle walk animation already handled in CSS
// You can add more fun logic here! For example:
/*document.querySelectorAll('.pix-card').forEach(card => {
  card.addEventListener('click', () => {
    alert('Game Coming Soon: ' + card.querySelector('.name').textContent);
  });
});*/
// Redirect to Recycling Hero game on card click
document.getElementById('recyclingHero').addEventListener('click', () => {
  window.location.href = 'recycling-hero.html';  // Update path if needed
});
