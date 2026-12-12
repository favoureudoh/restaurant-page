
import "./styles.css";

import initialPageLoad from "./pages/initialPageLoad";
import loadHome from "./pages/home";
import loadMenu from "./pages/menu";
import loadContact from "./pages/contact";

const content = document.querySelector("#content");

// Load homepage when website opens
initialPageLoad();

// Home button
document.querySelector("#home-btn").addEventListener("click", () => {
    content.innerHTML = "";
    loadHome();
});

// Menu button
document.querySelector("#menu-btn").addEventListener("click", () => {
    content.innerHTML = "";
    loadMenu();
});

// Contact button
document.querySelector("#contact-btn").addEventListener("click", () => {
    content.innerHTML = "";
    loadContact();
});
