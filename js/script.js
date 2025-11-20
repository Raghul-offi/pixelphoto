/* ============================================================
   PIXEL PHOTOGRAPHY - Enhanced Global JavaScript (Optimized)
   Cleaner, Faster, Modular, Reusable
============================================================ */

/* ========== DOM Ready ========== */
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initActiveNav();
    initScrollAnimations();
    initCounters();
    initPortfolio();
    initTestimonials();
    initFAQ();
    initContactForm();
    initParallax();
    initSmoothScroll();
});

/* ============================================================
   NAVIGATION
============================================================ */
function initNavigation() {
    const menuToggle = document.querySelector("#menuToggle");
    const navLinks = document.querySelector("#navLinks");
    const navbar = document.querySelector(".navbar");

    if (!menuToggle || !navLinks) return;

    // Open/Close Menu
    menuToggle.addEventListener("click", () =>
        navLinks.classList.toggle("active")
    );

    // Close on link click
    navLinks.querySelectorAll("a").forEach(a =>
        a.addEventListener("click", () => navLinks.classList.remove("active"))
    );

    // Navbar Scroll Style
    if (navbar) {
        window.addEventListener("scroll", () =>
            navbar.classList.toggle("scrolled", window.scrollY > 50)
        );
    }
}

/* ============================================================
   ACTIVE NAVIGATION
============================================================ */
function initActiveNav() {
    const links = document.querySelectorAll(".nav-links a");
    const currentPage = location.pathname.split("/").pop() || "index.html";

    links.forEach(link => {
        const page = link.getAttribute("href");
        link.classList.toggle("active", page === currentPage);
    });
}

/* ============================================================
   SCROLL ANIMATIONS
============================================================ */
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll(".fade-in");

    const fadeObserver = new IntersectionObserver((entries) =>
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                fadeObserver.unobserve(entry.target);
            }
        }), {
        threshold: 0.1
    });

    fadeElements.forEach(el => fadeObserver.observe(el));

    // Portfolio reveal
    const portfolioItems = document.querySelectorAll(".portfolio-item");
    const portfolioObserver = new IntersectionObserver((entries) =>
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add("visible"), i * 120);
                portfolioObserver.unobserve(entry.target);
            }
        }), {
        threshold: 0.1
    });

    portfolioItems.forEach(item => portfolioObserver.observe(item));
}

/* ============================================================
   ANIMATED COUNTERS
============================================================ */
function initCounters() {
    document.querySelectorAll(".counter-number").forEach(counter => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounter(counter, parseInt(counter.dataset.target));
                counter.classList.add("counted");
                observer.disconnect();
            }
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

function animateCounter(el, target) {
    const duration = 1500;
    let start = 0;
    const step = () => {
        start += target / (duration / 16);
        if (start < target) {
            el.textContent = Math.floor(start);
            requestAnimationFrame(step);
        } else {
            el.textContent = target;
        }
    };
    step();
}

/* ============================================================
   PORTFOLIO LIGHTBOX
============================================================ */
function initPortfolio() {
    const items = document.querySelectorAll(".portfolio-item");
    const lightbox = $("#lightbox");
    const img = $("#lightboxImage");

    if (!lightbox || !img) return;

    let index = 0;
    const images = [...items].map(item => {
        const i = item.querySelector("img");
        return { src: i.src, alt: i.alt };
    });

    items.forEach((item, i) =>
        item.addEventListener("click", () => openLightbox(i))
    );

    const openLightbox = (i) => {
        index = i;
        setLightboxImage();
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    };

    const close = () => {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
    };

    const setLightboxImage = () => {
        img.src = images[index].src;
        img.alt = images[index].alt;
    };

    $("#lightboxClose")?.addEventListener("click", close);
    $("#lightboxNext")?.addEventListener("click", () => { index = (index + 1) % images.length; setLightboxImage(); });
    $("#lightboxPrev")?.addEventListener("click", () => { index = (index - 1 + images.length) % images.length; setLightboxImage(); });

    lightbox.addEventListener("click", e => e.target === lightbox && close());
}

/* Helper */
const $ = (sel) => document.querySelector(sel);

/* ============================================================
   TESTIMONIAL SLIDER
============================================================ */
function initTestimonials() {
    const track = $("#testimonialTrack");
    const cards = document.querySelectorAll(".testimonial-card");
    const dotsContainer = $("#testimonialDots");
    if (!track || cards.length === 0) return;

    let index = 0;
    let interval;

    // Dots
    if (dotsContainer) {
        cards.forEach((_, i) => {
            const dot = document.createElement("div");
            dot.classList.add("dot", ...(i === 0 ? ["active"] : []));
            dot.onclick = () => goTo(i);
            dotsContainer.appendChild(dot);
        });
    }

    const update = () => {
        track.style.transform = `translateX(-${index * 100}%)`;
        document.querySelectorAll(".dot")?.forEach((d, i) =>
            d.classList.toggle("active", i === index)
        );
    };

    const goTo = (i) => {
        index = i;
        update();
        restart();
    };

    const next = () => {
        index = (index + 1) % cards.length;
        update();
    };

    const restart = () => {
        clearInterval(interval);
        interval = setInterval(next, 4000);
    };

    $("#testimonialNext")?.addEventListener("click", () => { next(); restart(); });
    $("#testimonialPrev")?.addEventListener("click", () => { index = (index - 1 + cards.length) % cards.length; update(); restart(); });

    $(".testimonial-slider")?.addEventListener("mouseenter", () => clearInterval(interval));
    $(".testimonial-slider")?.addEventListener("mouseleave", () => restart());

    update();
    restart();
}

/* ============================================================
   FAQ ACCORDION
============================================================ */
function initFAQ() {
    document.querySelectorAll(".faq-item").forEach(item => {
        item.querySelector(".faq-question")?.addEventListener("click", () => {
            document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("active"));
            item.classList.toggle("active");
        });
    });
}

/* ============================================================
   CONTACT FORM
============================================================ */
function initContactForm() {
    const form = $("#contactForm");
    if (!form) return;

    const fields = ["name", "email", "phone", "shootType", "message"].map(id => $("#" + id));

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let valid = fields.every(f => validateField(f));
        if (valid) {
            showSuccessMessage();
            form.reset();
        }
    });

    fields.forEach(f => f?.addEventListener("blur", () => validateField(f)));
}

function validateField(field) {
    const value = field.value.trim();
    let valid = true;

    const rules = {
        name: () => value !== "",
        email: () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        phone: () => value.replace(/\D/g, "").length >= 10,
        shootType: () => value !== "",
        message: () => value !== ""
    };

    if (!rules[field.id]()) valid = false;

    field.parentElement.classList.toggle("error", !valid);
    return valid;
}

function showSuccessMessage() {
    const div = document.createElement("div");
    div.className = "success-toast";
    div.textContent = "Thank you! Your message has been sent successfully.";

    div.style.cssText = `
        position: fixed; top: 100px; right: 20px;
        background: var(--gold);
        color: black; padding: 18px 25px;
        border-radius: 10px; z-index: 3000;
        box-shadow: 0 10px 30px rgba(0,0,0,.5);
        animation: fadeIn .4s ease;
    `;

    document.body.appendChild(div);
    setTimeout(() => div.remove(), 4500);
}

/* ============================================================
   PARALLAX
============================================================ */
function initParallax() {
    const sections = document.querySelectorAll(".parallax-section");
    if (!sections.length) return;

    window.addEventListener("scroll", () => {
        let y = window.pageYOffset;
        sections.forEach(sec => {
            sec.style.transform = `translateY(${y * 0.4}px)`;
        });
    });
}

/* ============================================================
   SMOOTH SCROLL
============================================================ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link =>
        link.addEventListener("click", (e) => {
            const target = $(link.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        })
    );
}


