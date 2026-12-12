
import jollofImage from "../assets/jollof-rice.jpg";
import chickenImage from "../assets/grilled-chicken.jpg";
import chickRiceImage from "../assets/chickRice.jpg";

export default function loadMenu() {
    const content = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.textContent = "Our Menu";

    const menuItems = [
        {
            name: "Special Jollof Rice",
            description: "Delicious jollof rice served with tasty sides.",
            price: "₦5,000",
            image: jollofImage,
        },
        {
            name: "Grilled Chicken",
            description: "Freshly grilled chicken with special seasoning.",
            price: "₦7,000",
            image: chickenImage,
        },
        {
            name: "Chicken and Rice",
            description: "A satisfying meal of rice and grilled chicken.",
            price: "₦8,500",
            image: chickRiceImage,
        },
    ];

    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-container");

    menuItems.forEach((item) => {
        const card = document.createElement("div");
        card.classList.add("menu-card");

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;

        const name = document.createElement("h2");
        name.textContent = item.name;

        const description = document.createElement("p");
        description.textContent = item.description;

        const price = document.createElement("h3");
        price.textContent = item.price;

        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(description);
        card.appendChild(price);

        menuContainer.appendChild(card);
    });

    content.appendChild(heading);
    content.appendChild(menuContainer);
}
