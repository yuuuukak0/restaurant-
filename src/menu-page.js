export function loadMenu() {
  const container = document.querySelector("div#content");
  container.innerHTML = ""; // clear old content

  const menuDiv = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Our Menu";

  const dish1 = document.createElement("p");
  dish1.textContent = "🍝 Homemade Pasta - Fresh and delicious";

  const dish2 = document.createElement("p");
  dish2.textContent = "🥩 Grilled Steak - Juicy and tender";

  menuDiv.appendChild(title);
  menuDiv.appendChild(dish1);
  menuDiv.appendChild(dish2);

  container.appendChild(menuDiv);
}
