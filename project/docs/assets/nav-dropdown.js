const skipButton = document.getElementById("skip-to-toggle");
const secondaryNav = document.getElementById("secondary-nav");

skipButton.addEventListener("click", () =>{
    const isOpen = skipButton.getAttribute("aria-expanded") === "true";

skipButton.setAttribute("aria-expanded", String(!isOpen));

secondaryNav.classList.toggle("hidden", isOpen);

});

  // Close dropdown when clicking a section link
    secondaryNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            secondaryNav.classList.add("hidden");
            skipButton.setAttribute("aria-expanded", "false");
        });
    });

    // Close dropdown when clicking outside it
    document.addEventListener("click", (event) => {
        if (
            !secondaryNav.contains(event.target) &&
            !skipButton.contains(event.target)
        ) {
            secondaryNav.classList.add("hidden");
            skipButton.setAttribute("aria-expanded", "false");
        }
    });

    // Close dropdown with Escape
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            secondaryNav.classList.add("hidden");
            skipButton.setAttribute("aria-expanded", "false");
            skipButton.focus();
        }
    });