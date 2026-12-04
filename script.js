
document.addEventListener("DOMContentLoaded", () => {

    // Select elements
    const sections = document.querySelectorAll(".page-section");
    const navLinks = document.querySelectorAll(".nav-link");
    const targetButtons = document.querySelectorAll("[data-target]");
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinksContainer = document.querySelector(".nav-links");

    // Function to show a particular section
    function showSection(sectionId, updateHistory = true) {

        const targetSection = document.getElementById(sectionId);

        // Check whether the section exists
        if (!targetSection || !targetSection.classList.contains("page-section")) {
            sectionId = "home";
        }

        // Hide all sections and remove active class
        sections.forEach(section => {
            section.classList.remove("active-section");
            section.hidden = true;
        });

        // Show selected section
        const activeSection = document.getElementById(sectionId);

        if (activeSection) {
            activeSection.hidden = false;
            activeSection.classList.add("active-section");
        }

        // Update navigation active state
        navLinks.forEach(link => {
            const isActive = link.dataset.section === sectionId;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
        });

        // Update URL without reloading the page
        if (updateHistory) {
            history.pushState({ section: sectionId }, "", `#${sectionId}`);
        }

        // Close mobile menu after selecting a section
        if (navLinksContainer) {
            navLinksContainer.classList.remove("active");
        }

        if (menuToggle) {
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }

        // Start section content at the top
        const mainContent = document.querySelector("#main-content");

        if (mainContent) {
            mainContent.scrollTop = 0;
        }
    }

    // Navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();

            const sectionId = link.dataset.section;

            if (sectionId) {
                showSection(sectionId);
            }
        });
    });

    // Buttons that open other sections
    targetButtons.forEach(button => {
        button.addEventListener("click", () => {
            const sectionId = button.dataset.target;

            if (sectionId) {
                showSection(sectionId);
            }
        });
    });

    // Mobile menu toggle
    if (menuToggle && navLinksContainer) {
        menuToggle.addEventListener("click", () => {

            const isOpen = navLinksContainer.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", isOpen);
        });
    }

    // Browser back and forward buttons
    window.addEventListener("popstate", () => {
        const sectionId = window.location.hash.replace("#", "") || "home";
        showSection(sectionId, false);
    });

    // Open the section specified in the URL
    const initialSection = window.location.hash.replace("#", "") || "home";
    showSection(initialSection, false);

    // Projects slider functionality
    const projectSlides = document.querySelectorAll(".project-slide");
    const projectPrev = document.querySelector("#project-prev");
    const projectNext = document.querySelector("#project-next");
    const projectPage = document.querySelector("#project-page");

    let currentProjectSlide = 0;

    function showProjectSlide(index) {
        if (projectSlides.length === 0) return;

        projectSlides.forEach((slide, i) => {
            slide.classList.toggle("active-slide", i === index);
        });

        if (projectPage) {
            projectPage.textContent =
                `${index + 1} / ${projectSlides.length}`;
        }

        if (projectPrev) {
            projectPrev.disabled = index === 0;
        }

        if (projectNext) {
            projectNext.disabled = index === projectSlides.length - 1;
        }
    }

    if (projectPrev) {
        projectPrev.addEventListener("click", () => {
            if (currentProjectSlide > 0) {
                currentProjectSlide--;
                showProjectSlide(currentProjectSlide);
            }
        });
    }

    if (projectNext) {
        projectNext.addEventListener("click", () => {
            if (currentProjectSlide < projectSlides.length - 1) {
                currentProjectSlide++;
                showProjectSlide(currentProjectSlide);
            }
        });
    }

    showProjectSlide(currentProjectSlide);

    // Typing animation
    const typingText = document.querySelector("#typing-text");

    if (typingText) {
        const words = [
            "Full Stack Developer",
            "Web Developer",
            "Problem Solver"
        ];

        let wordIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        function typeEffect() {
            const currentWord = words[wordIndex];

            if (!deleting) {
                typingText.textContent = currentWord.substring(0, characterIndex + 1);
                characterIndex++;

                if (characterIndex === currentWord.length) {
                    deleting = true;
                    setTimeout(typeEffect, 1200);
                    return;
                }
            } else {
                typingText.textContent = currentWord.substring(0, characterIndex - 1);
                characterIndex--;

                if (characterIndex === 0) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                }
            }

            setTimeout(typeEffect, deleting ? 60 : 100);
        }

        typeEffect();
    }

    // Contact form validation
    const contactForm = document.querySelector("#contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", event => {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const name = contactForm.querySelector('[name="name"]')?.value.trim();
            const email = contactForm.querySelector('[name="email"]')?.value.trim();
            const message = contactForm.querySelector('[name="message"]')?.value.trim();

            if (!name || !email || !message) {
                alert("Please fill in all required fields.");
                return;
            }

            alert(`Thank you, ${name}! Your form details have been validated.`);

            contactForm.reset();
        });
    }

    // Update footer year if the element exists
    const yearElement = document.querySelector("#current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
