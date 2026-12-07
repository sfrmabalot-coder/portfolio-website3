document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // CONTACT FORM
    // =========================

    const contactForm = document.getElementById("contactForm");

    const formMessage = document.getElementById("formMessage");


    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value.trim();

        const message = document.getElementById("message").value.trim();


        // Check empty fields

        if (name === "" || email === "" || subject === "" || message === "") {

            formMessage.textContent = "Please fill in all fields.";

            formMessage.className = "error";

            return;

        }


        // Check email format

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent = "Please enter a valid email address.";

            formMessage.className = "error";

            return;

        }


        // Display success message

        formMessage.textContent =
            "Opening your email app. Press send there to deliver your message.";

        formMessage.className = "success";


        // Open the visitor's email app with the message filled in

        window.location.href = "mailto:franklynmabalot2@gmail.com"
            + "?subject=" + encodeURIComponent(subject)
            + "&body=" + encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");

    });

});