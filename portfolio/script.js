
// =====================================
// 1. Select HTML container
// =====================================

const pageContent = document.getElementById("page-content");


// =====================================
// 2. Store all HTML file paths
// =====================================

const pages = [
    "pages/about.html",
    "pages/skills.html",
    "pages/project.html",
    "pages/experience.html",
    "pages/education.html",
    "pages/contact.html"
];


// =====================================
// 3. Load all HTML pages
// =====================================

async function loadPages() {

    try {

        // Fetch all HTML files
        const responses = await Promise.all(
            pages.map(page => fetch(page))
        );

        // Check if files loaded successfully
        responses.forEach((response, index) => {

            if (!response.ok) {
                throw new Error(
                    `Unable to load ${pages[index]}`
                );
            }

        });

        // Convert responses into HTML text
        const htmlPages = await Promise.all(
            responses.map(response => response.text())
        );

        // Insert all HTML sections into main container
        pageContent.innerHTML = htmlPages.join("");

        console.log("All sections loaded successfully!");

        // Run functions after HTML is inserted
        setupNavigation();
        setupContactForm();
        setupMobileMenu();

        // Open section if URL contains a hash
        scrollToCurrentSection();

    } catch (error) {

        console.error("Loading Error:", error);

        pageContent.innerHTML =
            "<p>Unable to load portfolio sections. Please check your files.</p>";

    }

}


// =====================================
// 4. Navbar Navigation
// =====================================

function setupNavigation() {

    const navLinks = document.querySelectorAll(
        'nav a[href^="#"]'
    );

    navLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const sectionId = this.getAttribute("href");

            const targetSection =
                document.querySelector(sectionId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                history.pushState(null, "", sectionId);

            }

        });

    });

}


// =====================================
// 5. Handle URL Hash on Page Reload
// =====================================

function scrollToCurrentSection() {

    const sectionId = window.location.hash;

    if (sectionId) {

        const targetSection =
            document.querySelector(sectionId);

        if (targetSection) {

            setTimeout(() => {

                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }, 100);

        }

    }

}


// =====================================
// 6. Contact Form Validation
// =====================================

function setupContactForm() {

    const contactForm =
        document.getElementById("contact-form");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const message =
            document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please fill all fields.");

            return;

        }

        alert("Form validation successful!");

        contactForm.reset();

    });

}


// =====================================
// 7. Mobile Navbar Toggle
// =====================================

function setupMobileMenu() {

    const menuButton =
        document.getElementById("menu-button");

    const navbar =
        document.querySelector("nav");

    if (!menuButton || !navbar) return;

    menuButton.addEventListener("click", function () {

        navbar.classList.toggle("active");

    });

}


// =====================================
// 8. Start Portfolio
// =====================================

loadPages();
