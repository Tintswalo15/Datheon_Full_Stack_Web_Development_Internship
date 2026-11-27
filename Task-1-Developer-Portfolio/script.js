
/* =========================================
   PORTFOLIO JAVASCRIPT
========================================= */

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after selecting a link

navItems.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.textContent = "☰";
    });
});


// DARK AND LIGHT THEME

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Load previously saved theme

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
    body.classList.add("light-theme");
    themeToggle.textContent = "☾";
} else {
    themeToggle.textContent = "☀";
}

// Switch themes

themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-theme");

    const isLightTheme = body.classList.contains("light-theme");

    themeToggle.textContent = isLightTheme ? "☾" : "☀";

    localStorage.setItem(
        "portfolio-theme",
        isLightTheme ? "light" : "dark"
    );
});


// PROJECT DETAILS MODAL

const projectButtons = document.querySelectorAll(".project-btn");
const projectModal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalClose = document.getElementById("modal-close");

let lastFocusedElement = null;

// Open project modal

projectButtons.forEach(button => {
    button.addEventListener("click", () => {
        const title = button.dataset.title;
        const description = button.dataset.description;

        lastFocusedElement = button;

        modalTitle.textContent = title;
        modalDescription.textContent = description;

        projectModal.classList.add("active");
        projectModal.setAttribute("aria-hidden", "false");

        body.classList.add("modal-open");

        modalClose.focus();
    });
});

// Close project modal

function closeProjectModal() {
    projectModal.classList.remove("active");
    projectModal.setAttribute("aria-hidden", "true");

    body.classList.remove("modal-open");

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

modalClose.addEventListener("click", closeProjectModal);

// Close when clicking outside the modal content

projectModal.addEventListener("click", event => {
    if (event.target === projectModal) {
        closeProjectModal();
    }
});

// Close when pressing Escape

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && projectModal.classList.contains("active")) {
        closeProjectModal();
    }
});


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent = new Date().getFullYear();


// ACTIVE NAVIGATION LINK ON SCROLL

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 130;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();
