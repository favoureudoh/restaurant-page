
export default function loadContact() {
    const content = document.querySelector("#content");

    const heading = document.createElement("h1");
    heading.textContent = "Contact Us";

    const description = document.createElement("p");
    description.textContent =
        "We would love to hear from you! Visit us or get in touch.";

    const address = document.createElement("p");
    address.textContent = "Address: 25 Food Street, Lagos.";

    const phone = document.createElement("p");
    phone.textContent = "Phone: 08012345678";

    const email = document.createElement("p");
    email.textContent = "Email: hello@savorybites.com";

    content.appendChild(heading);
    content.appendChild(description);
    content.appendChild(address);
    content.appendChild(phone);
    content.appendChild(email);
}
