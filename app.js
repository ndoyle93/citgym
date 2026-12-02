
// Citi Gym website JavaScript

// DARK MODE BUTTON

var themeButton = document.getElementById("theme-button");

if (themeButton) {
    themeButton.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "Light mode";
        } else {
            themeButton.textContent = "Dark mode";
        }
    });
}


// ACTIVITY FILTER

var activitySearch = document.getElementById("activity-search");

if (activitySearch) {
    var levelFilter = document.getElementById("filter-level");
    var activityCards = document.querySelectorAll(".activity-card");
    var activityMessage = document.getElementById("activity-message");
    var clearButton = document.getElementById("activity-clear");

    function filterActivities() {

        var searchText = activitySearch.value.toLowerCase();
        var selectedLevel = levelFilter.value;
        var visibleCount = 0;

        activityCards.forEach(function(card) {

            var cardText = card.textContent.toLowerCase();

            var searchMatch = cardText.includes(searchText);

            var levelMatch = selectedLevel === "" || 
                card.dataset.level === selectedLevel;

            if (searchMatch && levelMatch) {
                card.style.display = "block";
                visibleCount = visibleCount + 1;
            } else {
                card.style.display = "none";
            }

        });

        activityMessage.textContent = visibleCount + " activities found.";
    }

    activitySearch.addEventListener("input", filterActivities);

    levelFilter.addEventListener("change", filterActivities);

    clearButton.addEventListener("click", function() {
        activitySearch.value = "";
        levelFilter.value = "";
        filterActivities();
    });

    filterActivities();
}


// CONTACT FORM

var contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        var formMessage = document.getElementById("form-message");

        formMessage.textContent = "Thank you. Your message has been sent successfully.";

        contactForm.reset();

    });
}

