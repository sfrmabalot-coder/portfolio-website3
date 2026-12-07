document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // PROJECT FILTERING
    // =========================

    const filterButtons = document.querySelectorAll(".filter-btn");

    const projectCards = document.querySelectorAll(".project-card");

    const noProjectsMessage = document.querySelector(".no-projects");


    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Remove active class from all buttons

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });


            // Activate selected button

            button.classList.add("active");


            // Get selected category

            const selectedCategory = button.dataset.filter;

            let visibleProjects = 0;


            // Filter project cards

            projectCards.forEach(function (card) {

                const projectCategory = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    selectedCategory === projectCategory
                ) {

                    card.style.display = "block";

                    visibleProjects++;

                } else {

                    card.style.display = "none";

                }

            });


            // Show message if no projects are available

            if (visibleProjects === 0) {

                noProjectsMessage.style.display = "block";

            } else {

                noProjectsMessage.style.display = "none";

            }

        });

    });

});