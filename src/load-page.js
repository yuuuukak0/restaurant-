import resto from "../images/restaurant-interieur.jpg";
const container = document.querySelector("div#content") 
 container.innerHTML = ""; 
const img = document.createElement("img")
img.src =resto

export function loadHome() {
  const container = document.querySelector("div#content");
  container.innerHTML = ""; // clear old content ✅

  const img = document.createElement("img");
  img.src = resto;

  const desc = document.createElement("p");
  desc.textContent="Welcome to our restaurant, where every detail is designed to make your experience unforgettable. From the warm and cozy atmosphere to the carefully crafted dishes made with the freshest ingredients, we take pride in offering more than just a meal — we offer a true culinary journey. Whether you come to enjoy a quiet dinner, celebrate with friends, or simply indulge in delicious flavors, our team is dedicated to making every visit special."

  container.appendChild(img);
  container.appendChild(desc);
}


