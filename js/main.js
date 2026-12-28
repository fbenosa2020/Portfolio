
/* ==========================================
   FROILAN BENOSA - PORTFOLIO JAVASCRIPT
   Modern Interactive Portfolio
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // 1. CONFIGURATION
    // ======================================

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const navbar = document.querySelector(".navbar");
    const hamburger = document.querySelector(".hamburger");
    const navContainer = document.querySelector(".nav-links");
    const navbarLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section[id]");

    const scrollBehavior = prefersReducedMotion ? "auto" : "smooth";


    // ======================================
    // 2. HERO IMAGE SLIDESHOW
    // ======================================

    const heroImage = document.getElementById("heroImage");

    const images = [
        "./images/froi.jpg",
        "./images/froi2.jpg",
        "./images/froi3.jpg"
    ];

    let currentImageIndex = 0;
    let slideshowInterval;

    if (heroImage && images.length > 1) {

        // Preload images to reduce flickering.
        images.forEach(src => {
            const img = new Image();
            img.src = src;
        });

        heroImage.src = images[0];

        if (!prefersReducedMotion) {

            slideshowInterval = setInterval(() => {

                heroImage.style.opacity = "0";
                heroImage.style.transform = "scale(0.97)";

                setTimeout(() => {

                    currentImageIndex =
                        (currentImageIndex + 1) % images.length;

                    heroImage.src = images[currentImageIndex];

                    heroImage.style.opacity = "1";
                    heroImage.style.transform = "scale(1)";

                }, 350);

            }, 5000);
        }
    }


    // ======================================
    // 3. MOBILE NAVIGATION
    // ======================================

    function openMenu() {

        if (!hamburger || !navContainer) return;

        navContainer.classList.add("active");
        hamburger.classList.add("active");

        hamburger.setAttribute("aria-expanded", "true");
        hamburger.setAttribute("aria-label", "Close navigation");

        document.body.style.overflow = "hidden";
    }

    function closeMenu() {

        if (!hamburger || !navContainer) return;

        navContainer.classList.remove("active");
        hamburger.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation");

        document.body.style.overflow = "";

        hamburger.querySelectorAll("span").forEach(span => {
            span.style.transform = "";
            span.style.opacity = "";
        });
    }

    if (hamburger && navContainer) {

        // Make existing div accessible as a button.
        hamburger.setAttribute("role", "button");
        hamburger.setAttribute("tabindex", "0");
        hamburger.setAttribute("aria-label", "Open navigation");
        hamburger.setAttribute("aria-expanded", "false");

        function toggleMenu() {

            if (navContainer.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        }

        hamburger.addEventListener("click", toggleMenu);

        hamburger.addEventListener("keydown", e => {

            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleMenu();
            }

        });

        // Animate hamburger icon.
        const menuStyle = document.createElement("style");

        menuStyle.textContent = `
            .hamburger.active span:nth-child(1) {
                transform: translateY(8px) rotate(45deg);
            }

            .hamburger.active span:nth-child(2) {
                opacity: 0;
            }

            .hamburger.active span:nth-child(3) {
                transform: translateY(-8px) rotate(-45deg);
            }
        `;

        document.head.appendChild(menuStyle);

        // Close after selecting a navigation link.
        navbarLinks.forEach(link => {

            link.addEventListener("click", () => {
                closeMenu();
            });

        });

        // Close when clicking outside.
        document.addEventListener("click", e => {

            if (
                navContainer.classList.contains("active") &&
                !hamburger.contains(e.target) &&
                !navContainer.contains(e.target)
            ) {
                closeMenu();
            }

        });

        // Close using Escape.
        document.addEventListener("keydown", e => {

            if (e.key === "Escape") {
                closeMenu();
                hamburger.focus();
            }

        });

        // Close if switching to desktop screen.
        window.addEventListener("resize", () => {

            if (window.innerWidth > 768) {
                closeMenu();
            }

        });
    }


    // ======================================
    // 4. SMOOTH NAVIGATION
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", e => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            e.preventDefault();

            const navbarHeight = navbar
                ? navbar.offsetHeight
                : 70;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                navbarHeight -
                15;

            window.scrollTo({
                top: targetPosition,
                behavior: scrollBehavior
            });

            // Update browser hash.
            history.replaceState(null, "", targetId);

            // Highlight contact section briefly.
            if (targetId === "#contact") {

                target.classList.add("highlight-section");

                setTimeout(() => {
                    target.classList.remove("highlight-section");
                }, 1500);

            }

        });

    });


    // ======================================
    // 5. NAVBAR SCROLL EFFECT
    // ======================================

    function updateNavbar() {

        if (!navbar) return;

        if (window.scrollY > 50) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", updateNavbar, {
        passive: true
    });

    updateNavbar();

    // Additional navbar appearance.
    const navbarStyle = document.createElement("style");

    navbarStyle.textContent = `
        .navbar.scrolled {
            background: rgba(8, 13, 24, 0.97);
            box-shadow: 0 8px 30px rgba(0, 0, 0, 0.25);
            border-bottom-color: rgba(56, 189, 248, 0.2);
        }

        .highlight-section {
            outline: 1px solid rgba(56, 189, 248, 0.25);
            outline-offset: -2px;
        }
    `;

    document.head.appendChild(navbarStyle);


    // ======================================
    // 6. SCROLL REVEAL ANIMATIONS
    // ======================================

    const fadeElements = document.querySelectorAll(".fade-section");

    if ("IntersectionObserver" in window) {

        const fadeObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    fadeObserver.unobserve(entry.target);

                }

            });

        }, {
            threshold: 0.08,
            rootMargin: "0px 0px -40px 0px"
        });

        fadeElements.forEach(element => {
            fadeObserver.observe(element);
        });

    } else {

        fadeElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // ======================================
    // 7. ACTIVE NAVIGATION HIGHLIGHTING
    // ======================================

    function updateActiveNavigation() {

        if (!sections.length) return;

        const offset = (navbar?.offsetHeight || 70) + 100;

        let currentSection = sections[0].id;

        sections.forEach(section => {

            const sectionTop = section.getBoundingClientRect().top;

            if (sectionTop <= offset) {
                currentSection = section.id;
            }

        });

        navbarLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") === `#${currentSection}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }

        });

    }

    let navigationFrame = false;

    window.addEventListener("scroll", () => {

        if (!navigationFrame) {

            window.requestAnimationFrame(() => {

                updateActiveNavigation();

                navigationFrame = false;

            });

            navigationFrame = true;
        }

    }, { passive: true });

    updateActiveNavigation();


    // ======================================
    // 8. SKILL BAR ANIMATIONS
    // ======================================

    const skillBars = document.querySelectorAll(".skill-progress");

    if ("IntersectionObserver" in window) {

        const skillObserver = new IntersectionObserver(entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    const bar = entry.target;

                    const targetWidth = bar.style.width;

                    bar.style.width = "0%";

                    requestAnimationFrame(() => {

                        requestAnimationFrame(() => {

                            bar.style.width = targetWidth;

                        });

                    });

                    skillObserver.unobserve(bar);

                }

            });

        }, {
            threshold: 0.5
        });

        skillBars.forEach(bar => {
            skillObserver.observe(bar);
        });

    } else {

        skillBars.forEach(bar => {
            bar.style.width = bar.dataset.width || bar.style.width;
        });

    }


    // ======================================
    // 9. PROFILE IMAGE EFFECTS
    // ======================================

    const imageContainer = document.querySelector(".image-container");

    if (imageContainer && !prefersReducedMotion) {

        const supportsHover = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

        if (supportsHover) {

            imageContainer.addEventListener("mousemove", e => {

                const rect = imageContainer.getBoundingClientRect();

                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * 4;
                const rotateY = ((centerX - x) / centerX) * 4;

                imageContainer.style.transform = `
                    perspective(1000px)
                    translateY(-5px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                `;

            });

            imageContainer.addEventListener("mouseleave", () => {

                imageContainer.style.transform = "";

            });

        }

    }


    // ======================================
    // 10. PROJECT CARD INTERACTIONS
    // ======================================

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("project-active");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("project-active");
        });

    });


    // ======================================
    // 11. CONTACT FORM - FORMSPREE
    // ======================================

    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {

        const submitBtn = contactForm.querySelector(
            'button[type="submit"]'
        );

        // Accessible response message.
        const formStatus = document.createElement("div");

        formStatus.className = "form-status";
        formStatus.setAttribute("role", "status");
        formStatus.setAttribute("aria-live", "polite");

        contactForm.appendChild(formStatus);

        const formStatusStyle = document.createElement("style");

        formStatusStyle.textContent = `
            .form-status {
                margin-top: 15px;
                text-align: center;
                font-size: 0.9rem;
                font-weight: 500;
            }

            .form-status.success {
                color: #34d399;
            }

            .form-status.error {
                color: #f87171;
            }

            .contact-form button:disabled {
                opacity: 0.7;
                cursor: not-allowed;
            }
        `;

        document.head.appendChild(formStatusStyle);

        contactForm.addEventListener("submit", async e => {

            e.preventDefault();

            if (!contactForm.reportValidity()) return;

            if (!submitBtn || submitBtn.disabled) return;

            const originalContent = submitBtn.innerHTML;

            submitBtn.disabled = true;

            submitBtn.innerHTML =
                '<i class="fas fa-spinner fa-spin"></i> Sending...';

            formStatus.textContent = "";
            formStatus.className = "form-status";

            try {

                const response = await fetch(contactForm.action, {

                    method: "POST",

                    body: new FormData(contactForm),

                    headers: {
                        "Accept": "application/json"
                    }

                });

                if (response.ok) {

                    formStatus.textContent =
                        "Your message was sent successfully! Thank you for reaching out.";

                    formStatus.classList.add("success");

                    contactForm.reset();

                } else {

                    throw new Error("Message submission failed.");

                }

            } catch (error) {

                formStatus.textContent =
                    "Unable to send your message. Please check your connection and try again.";

                formStatus.classList.add("error");

            } finally {

                submitBtn.disabled = false;
                submitBtn.innerHTML = originalContent;

            }

        });

    }


    // ======================================
    // 12. SCROLL TO TOP BUTTON
    // ======================================

    const scrollTopBtn = document.createElement("button");

    scrollTopBtn.type = "button";
    scrollTopBtn.className = "scroll-top-btn";
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';

    scrollTopBtn.setAttribute("aria-label", "Scroll to top");
    scrollTopBtn.setAttribute("title", "Back to top");

    document.body.appendChild(scrollTopBtn);

    const scrollButtonStyle = document.createElement("style");

    scrollButtonStyle.textContent = `
        .scroll-top-btn {
            position: fixed;
            right: 25px;
            bottom: 25px;
            width: 48px;
            height: 48px;

            display: flex;
            justify-content: center;
            align-items: center;

            border: 1px solid rgba(56, 189, 248, 0.4);
            border-radius: 12px;

            background: linear-gradient(135deg, #2563eb, #38bdf8);
            color: white;

            font-size: 1.1rem;
            cursor: pointer;

            opacity: 0;
            visibility: hidden;
            transform: translateY(15px);

            transition: all 0.3s ease;
            z-index: 999;

            box-shadow: 0 8px 25px rgba(37, 99, 235, 0.3);
        }

        .scroll-top-btn.show {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        .scroll-top-btn:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 30px rgba(56, 189, 248, 0.35);
        }

        @media (max-width: 480px) {
            .scroll-top-btn {
                right: 15px;
                bottom: 15px;
                width: 43px;
                height: 43px;
            }
        }
    `;

    document.head.appendChild(scrollButtonStyle);

    function updateScrollButton() {

        scrollTopBtn.classList.toggle(
            "show",
            window.scrollY > 400
        );

    }

    window.addEventListener("scroll", updateScrollButton, {
        passive: true
    });

    updateScrollButton();

    scrollTopBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: scrollBehavior
        });

    });


    // ======================================
    // 13. PARTICLE BACKGROUND
    // ======================================

    class InteractiveBackground {

        constructor() {

            this.hero = document.querySelector(".hero");

            if (!this.hero || prefersReducedMotion) return;

            this.init();

        }

        init() {

            this.createParticles();

        }

        createParticles() {

            const container = document.createElement("div");

            container.className = "particles-background";

            container.setAttribute("aria-hidden", "true");

            // Keep particle count low for performance.
            const particleCount = window.innerWidth < 768 ? 12 : 24;

            for (let i = 0; i < particleCount; i++) {

                const particle = document.createElement("div");

                const sizes = ["small", "medium", "large"];

                const randomSize =
                    sizes[Math.floor(Math.random() * sizes.length)];

                particle.className = `particle ${randomSize}`;

                particle.style.left = `${Math.random() * 100}%`;

                particle.style.animationDelay =
                    `${Math.random() * 15}s`;

                particle.style.animationDuration =
                    `${15 + Math.random() * 10}s`;

                container.appendChild(particle);

            }

            this.hero.prepend(container);

        }

    }

    new InteractiveBackground();


    // ======================================
    // 14. IMAGE ERROR HANDLING
    // ======================================

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            img.classList.add("image-error");

            console.warn(
                "Unable to load image:",
                img.getAttribute("src")
            );

        });

    });


    // ======================================
    // 15. INITIALIZE
    // ======================================

    console.log(
        "%c Froilan Benosa | Portfolio Loaded Successfully ",
        "background:#2563eb;color:white;padding:10px;border-radius:5px;font-weight:bold;"
    );

});
