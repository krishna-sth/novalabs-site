document.addEventListener("DOMContentLoaded", () => {
    // Loader
    window.addEventListener("load", () => {
        const loader = document.getElementById("loader");
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    });

    // Hamburger Menu
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute("href"));
            target.scrollIntoView({ behavior: "smooth" });
        });
    });

    // Particles.js with Pulse Effect
    if (typeof particlesJS !== "undefined") {
        particlesJS("particles-js", {
            particles: {
                number: { value: 50, density: { enable: true, value_area: 800 } },
                color: { value: "#ffffff" },
                shape: { type: "circle" },
                opacity: { value: 0.5, random: false, anim: { enable: true, speed: 1, opacity_min: 0.3, sync: false } },
                size: { value: 3, random: true },
                line_linked: { enable: true, distance: 150, color: "#ffffff", opacity: 0.4, width: 1 },
                move: { enable: true, speed: 2, direction: "none", random: false, straight: false, out_mode: "out", bounce: false }
            },
            interactivity: {
                detect_on: "canvas",
                events: { onhover: { enable: true, mode: "repulse" }, onclick: { enable: true, mode: "push" }, resize: true },
                modes: { repulse: { distance: 100, duration: 0.4 }, push: { particles_nb: 4 } }
            },
            retina_detect: true
        });
        console.log("Particles.js initialized successfully");
    } else {
        console.error("Particles.js not loaded");
        document.getElementById("particles-js").style.display = "none";
        document.getElementById("particles-fallback").style.display = "flex";
    }

    // Swiper.js
    if (typeof Swiper !== "undefined") {
        new Swiper(".swiper-container", {
            slidesPerView: 1,
            spaceBetween: 16,
            pagination: { el: ".swiper-pagination", clickable: true },
            navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
            breakpoints: {
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
            },
            speed: 600,
            effect: "fade",
            fadeEffect: { crossFade: true }
        });
        console.log("Swiper initialized");
    } else {
        console.error("Swiper not loaded");
    }

    // Form Submission
    const form = document.getElementById("contact-form");
    const formMessage = document.getElementById("form-message");
    form.addEventListener("submit", async (e) => {
        e.preventDefault();
        formMessage.textContent = "Sending...";
        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { "Accept": "application/json" }
            });
            if (response.ok) {
                formMessage.textContent = "Message sent successfully!";
                form.reset();
            } else {
                formMessage.textContent = "Error sending message. Please try again.";
            }
        } catch (error) {
            formMessage.textContent = "Error sending message. Please try again.";
        }
    });

    // Modals
    document.querySelectorAll(".portfolio-item").forEach(item => {
        item.addEventListener("click", () => {
            const modalId = item.getAttribute("data-modal");
            const modal = document.getElementById(modalId);
            modal.style.display = "flex";
            modal.querySelector(".modal-content").focus();
        });
    });

    document.querySelectorAll(".modal-close").forEach(close => {
        close.addEventListener("click", () => {
            close.closest(".modal").style.display = "none";
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            document.querySelectorAll(".modal").forEach(modal => {
                modal.style.display = "none";
            });
        }
    });

    // Back to Top
    const backToTop = document.getElementById("back-to-top");
    window.addEventListener("scroll", () => {
        backToTop.style.display = window.scrollY > 300 ? "block" : "none";
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Scroll-Triggered Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("animate");
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll(".section, .service-card, .portfolio-item, .testimonial-card").forEach(el => {
        observer.observe(el);
    });
});