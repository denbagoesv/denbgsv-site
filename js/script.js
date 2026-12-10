const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");


// ==================================================
// MOBILE MENU
// ==================================================

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// ==================================================
// CLOSE MENU AFTER CLICK
// ==================================================

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// ==================================================
// ACTIVE NAVIGATION
// ==================================================

const sections = document.querySelectorAll(
    "main section[id]"
);

const observer = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (!entry.isIntersecting) {
                return;
            }

            navLinks.forEach((link) => {

                const target =
                    link.getAttribute("href");

                link.classList.toggle(
                    "active",
                    target === `#${entry.target.id}`
                );

            });

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);


sections.forEach((section) => {
    observer.observe(section);
});
