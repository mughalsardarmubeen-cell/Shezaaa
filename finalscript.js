
// 1. Welcome Button Functionality

const welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.addEventListener("click", function() {

    const welcomeMessage = document.getElementById("welcomeMessage");

    welcomeMessage.textContent = "Welcome! Thank you for visiting my portfolio.";

});


// 2. Background Color Change Functionality

const colorBtn = document.getElementById("colorBtn");

const aboutCard = document.querySelector(".about-card");

colorBtn.addEventListener("click", function() {

    aboutCard.classList.toggle("changed");

});


// 3. Contact Form Validation

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    // Stop page from refreshing
    event.preventDefault();

    // Get input values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all fields.";

        formMessage.style.color = "#f87171";

    }

    // Check valid email
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        formMessage.textContent = "Please enter a valid email address.";

        formMessage.style.color = "#f87171";

    }

    // Successful submission
    else {

        formMessage.textContent =
            "Thank you, " + name + "! Your message has been submitted successfully.";

        formMessage.style.color = "#4ade80";

        contactForm.reset();

    }

});
