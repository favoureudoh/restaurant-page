
import restaurantImage from "../assets/restaurant.jpg";

export default function loadHome() {
    const content = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.textContent = "Welcome to Savory Bites";

    const description = document.createElement("p");
    description.textContent =
        "Enjoy delicious meals prepared with fresh ingredients. " +
        "Good food, great taste and memorable moments await you.";

    const image = document.createElement("img");
    image.src = restaurantImage;
    image.alt = "Delicious restaurant meal";

    const section = document.createElement("section");
    section.classList.add("home");

    section.appendChild(heading);
    section.appendChild(description);
    section.appendChild(image);

    content.appendChild(section);
}
