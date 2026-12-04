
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
    const nameInput = contactForm.querySelector('[name="name"]');
    const emailInput = contactForm.querySelector('[name="email"]');
    const subjectInput = contactForm.querySelector('[name="subject"]');
    const contactMethodInputs = contactForm.querySelectorAll('[name="contact-method"]');
    const messageInput = contactForm.querySelector('[name="message"]');
    const consentInput = contactForm.querySelector('[name="consent"]');
    const formStatus = contactForm.querySelector("#form-status");

    const setError = (input, errorId, message) => {
        const errorElement = contactForm.querySelector(`#${errorId}`);

        if (errorElement) {
            errorElement.textContent = message;
        }

        if (input) {
            input.setAttribute("aria-invalid", message ? "true" : "false");
        }
    };

    const clearError = (input, errorId) => {
        setError(input, errorId, "");
    };

    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        let isValid = true;

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const subject = subjectInput.value;
        const contactMethod = contactForm.querySelector(
            '[name="contact-method"]:checked'
        );
        const message = messageInput.value.trim();

        // Name validation
        if (!name) {
            setError(nameInput, "name-error", "Please enter your name.");
            isValid = false;
        } else {
            clearError(nameInput, "name-error");
        }

        // Email validation
        if (!email) {
            setError(emailInput, "email-error", "Please enter your email.");
            isValid = false;
        } else if (emailInput.validity.typeMismatch) {
            setError(emailInput, "email-error", "Please enter a valid email address.");
            isValid = false;
        } else {
            clearError(emailInput, "email-error");
        }

        // Subject validation
        if (!subject) {
            setError(subjectInput, "subject-error", "Please select a subject.");
            isValid = false;
        } else {
            clearError(subjectInput, "subject-error");
        }

        // Contact method validation
        if (!contactMethod) {
            setError(contactMethodInputs[0], "contact-method-error", "Please choose a contact method.");
            isValid = false;
        } else {
            clearError(contactMethodInputs[0], "contact-method-error");
        }

        // Message validation
        if (!message) {
            setError(messageInput, "message-error", "Please enter your message.");
            isValid = false;
        } else {
            clearError(messageInput, "message-error");
        }

        // Consent validation
        if (!consentInput.checked) {
            setError(consentInput, "consent-error", "Please give your consent.");
            isValid = false;
        } else {
            clearError(consentInput, "consent-error");
        }

        if (!isValid) {
            if (formStatus) {
                formStatus.textContent = "Please correct the highlighted fields.";
            }
            return;
        }

        if (formStatus) {
            formStatus.textContent =
                "Your form details passed validation successfully!";
        }

        contactForm.reset();

        // Clear validation messages after reset
        contactForm.querySelectorAll(".error-message").forEach(error => {
            error.textContent = "";
        });

        contactForm.querySelectorAll('[aria-invalid="true"]').forEach(input => {
            input.removeAttribute("aria-invalid");
        });
    });

    // Clear individual errors when the user edits a field
    nameInput.addEventListener("input", () =>
        clearError(nameInput, "name-error")
    );

    emailInput.addEventListener("input", () =>
        clearError(emailInput, "email-error")
    );

    subjectInput.addEventListener("change", () =>
        clearError(subjectInput, "subject-error")
    );

    contactMethodInputs.forEach(input => {
        input.addEventListener("change", () =>
            clearError(contactMethodInputs[0], "contact-method-error")
        );
    });

    messageInput.addEventListener("input", () =>
        clearError(messageInput, "message-error")
    );

    consentInput.addEventListener("change", () =>
        clearError(consentInput, "consent-error")
    );
}
});
