document.addEventListener("DOMContentLoaded", function () {

    // Select all skill cards
    const skillCards = document.querySelectorAll(".skill-card");


    // Create observer for animation
    const observer = new IntersectionObserver(
        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    const card = entry.target;

                    // Show card
                    card.classList.add("show");


                    // Find progress bar
                    const progress =
                        card.querySelector(".progress-fill");

                    // Get percentage
                    const percentage =
                        progress.getAttribute("data-progress");


                    // Animate progress bar
                    progress.style.width = percentage + "%";


                    // Stop observing after animation
                    observer.unobserve(card);

                }

            });

        },
        {
            threshold: 0.2
        }
    );


    // Observe every skill card
    skillCards.forEach(function (card) {

        observer.observe(card);

    });

});