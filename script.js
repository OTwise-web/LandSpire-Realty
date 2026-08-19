const form = document.querySelector(".newsletter-form");
const email = form.querySelector("input");
const message = document.querySelector(".form-message");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (email.value.trim() === "") {
        message.textContent = "Please enter your email address.";

        setTimeout(function() {
            message.textContent = "";
        }, 2000);

        return;
    }

    if (!email.checkValidity()) {
        message.textContent = "Please enter a valid email address.";

        setTimeout(function() {
            message.textContent = "";
        }, 2000);

        return;
    }

    message.textContent = "Thank you for subscribing!";

    form.reset();

    setTimeout(function() {
        message.textContent = "";
    }, 2000);
});