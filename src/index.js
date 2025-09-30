import "./styles.css";
import { loadHome } from "./load-page";
import { loadMenu } from "./menu-page";
import { loadContact } from "./contact-page";

// Load Home by default
loadHome();

// Event listeners
document.querySelector("#homeBtn").addEventListener("click", loadHome);
document.querySelector("#menuBtn").addEventListener("click", loadMenu);
document.querySelector("#contactBtn").addEventListener("click", loadContact);
