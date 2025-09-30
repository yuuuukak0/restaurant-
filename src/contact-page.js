export function loadContact() {
  const container = document.querySelector("div#content");
  container.innerHTML = ""; // clear old content

  const contactDiv = document.createElement("div");

  const title = document.createElement("h2");
  title.textContent = "Contact Us";

  const phone = document.createElement("p");
  phone.textContent = "📞 Phone: +123 456 789";

  const email = document.createElement("p");
  email.textContent = "📧 Email: contact@restaurant.com";

  contactDiv.appendChild(title);
  contactDiv.appendChild(phone);
  contactDiv.appendChild(email);

  container.appendChild(contactDiv);
}
