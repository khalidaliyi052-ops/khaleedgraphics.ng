
/* ==========================
   KHALEED GRAPHICS
   WEBSITE INTERACTIONS
========================== */

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION
    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("active");

            menuBtn.textContent =
                navLinks.classList.contains("active")
                ? "✕"
                : "☰";

        });

        // CLOSE MENU AFTER CLICKING A LINK
        navLinks.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navLinks.classList.remove("active");
                menuBtn.textContent = "☰";

            });

        });

    }

    // SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(event) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

            }

        });

    });

    // REVEAL SECTIONS WHEN SCROLLING
    const sections = document.querySelectorAll(
        ".placeholder, .hero-content, .hero-visual"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.12
        });

        sections.forEach(section => {
            section.classList.add("reveal");
            observer.observe(section);
        });

    }

    // CURRENT YEAR
    const year = new Date().getFullYear();

    const footer = document.querySelector("footer p");

    if (footer) {
        footer.textContent =
            `© ${year} KHALEED GRAPHICS. All Rights Reserved.`;
    }

});

// WhatsApp Contact Form
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const email = document.getElementById("clientEmail").value.trim();
    const service = document.getElementById("projectType").value;
    const message = document.getElementById("projectMessage").value.trim();

    const whatsappMessage =
      `Hello Khaleed Graphics!\n\n` +
      `My Name: ${name}\n` +
      `My Email: ${email}\n` +
      `Service Needed: ${service}\n` +
      `Project Details: ${message}\n\n` +
      `I would like to make an enquiry.`;

    const whatsappURL =
      "https://wa.me/2348032565362?text=" +
      encodeURIComponent(whatsappMessage);

    window.open(whatsappURL, "_blank");
  });
}

// PORTFOLIO IMAGE LIGHTBOX
document.addEventListener("DOMContentLoaded", () => {
    const portfolioImages = document.querySelectorAll(
        ".portfolio-image img"
    );

    const lightbox = document.createElement("div");
    lightbox.className = "image-lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close preview">
            &times;
        </button>
        <img src="" alt="Portfolio preview">
    `;

    document.body.appendChild(lightbox);

    const previewImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector(".lightbox-close");

    portfolioImages.forEach((image) => {
        image.addEventListener("click", () => {
            if (!image.complete || image.naturalWidth === 0) return;

            previewImage.src = image.src;
            previewImage.alt = image.alt;
            lightbox.classList.add("active");
        });
    });

    function closePreview() {
        lightbox.classList.remove("active");
        previewImage.src = "";
    }

    closeButton.addEventListener("click", closePreview);

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closePreview();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closePreview();
        }
    });
});

// PORTFOLIO CATEGORY FILTERS
document.addEventListener("DOMContentLoaded", () => {
    const filterButtons = document.querySelectorAll(".portfolio-filter");
    const portfolioCards = document.querySelectorAll(".portfolio-card");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.filter;

            filterButtons.forEach((btn) => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            portfolioCards.forEach((card) => {
                const category = card.dataset.category;

                if (selectedFilter === "all" || category === selectedFilter) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });
});
