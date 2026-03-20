const ngos = [
 {
  "name": "Hara Jeevan",
  "desc": "An organization focused on waste management and environmental restoration. Its mission is to plant 10 million trees by 2040 to achieve 60% green coverage and re-engineer 60% of waste.",
  "phone": "8800255190, 9824004859",
  "email": "trees@harajeevan.org",
  "link": "https://harajeevan.org/"
},
 {
  "name": "The Art of Living",
  "desc": "An organization dedicated to creating a sustainable world by conserving soil, water, and vegetation. It promotes the efficient use of resources and environmental awareness for sustainable development.",
  "phone": null,
  "email": "info@projects.artofliving.org",
  "link": "https://waterconservation.artofliving.org/join-us-online.php"
},
  {
  "name": "Forrest",
  "desc": "An organization dedicated to forest conservation. Its vision is to create a world that values and cherishes nature through positive interventions, conservation awareness, and advocacy.",
  "phone": "9503786619, 9890288011",
  "email": "connect@forrest-india.org",
  "link": "https://docs.google.com/forms/d/e/1FAIpQLSceuSIxl0p05LsSov9kq8pXjn-xmj4ZyRnHV3ysHYhGoFTokA/viewform"
}
];

const grid = document.getElementById("ngoGrid");

ngos.forEach(ngo => {
  const card = document.createElement("div");
  card.className = "ngo-card";

  card.innerHTML = `
    <h2 class="ngo-name">${ngo.name}</h2>
    <p class="ngo-desc">${ngo.desc}</p>
    <p class="ngo-contact">📞 ${ngo.phone}</p>
    <p class="ngo-contact">📧 <a href="mailto:${ngo.email}">${ngo.email}</a></p>
    <a href="${ngo.link}" target="_blank" class="ngo-link">Visit Website</a>
  `;

  grid.appendChild(card);
});
