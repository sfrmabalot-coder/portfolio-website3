document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // SCROLL REVEAL ANIMATION
    // =========================

    const revealElements = document.querySelectorAll(
        ".journey-card, .goal-item, .section-heading"
    );

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });


    function revealOnScroll() {

        revealElements.forEach(function (element) {

            const elementPosition = element.getBoundingClientRect().top;
            const screenHeight = window.innerHeight;

            if (elementPosition < screenHeight - 100) {

                element.classList.add("show");

            }

        });

    }


    // Run animation when scrolling

    window.addEventListener("scroll", revealOnScroll);

    // Run once when page loads

    revealOnScroll();

});
