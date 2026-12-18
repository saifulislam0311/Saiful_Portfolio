/* =========================================
   GLOBAL ERROR HANDLER
   (prevents one error from breaking everything)
========================================= */

window.addEventListener("error", function (e) {
    console.warn("Script error caught:", e.message);
});


/* =========================================
   1. TYPING ANIMATION
========================================= */

(function initTyping() {
    try {
        const typingText = document.getElementById("typing-text");

        if (!typingText) return;

        const texts = [
            "CSE Student",
            "Aspiring Data Scientist",
            "Machine Learning Enthusiast",
            "Web Developer"
        ];

        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {

            const currentText = texts[textIndex];

            if (isDeleting) {
                typingText.textContent =
                    currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent =
                    currentText.substring(0, charIndex + 1);
                charIndex++;
            }

            let speed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentText.length) {
                speed = 1500;
                isDeleting = true;
            }

            if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                speed = 500;
            }

            setTimeout(typeEffect, speed);
        }

        typeEffect();

    } catch (e) {
        console.warn("Typing animation failed:", e);
    }
})();


/* =========================================
   2. CUSTOM CURSOR (Independent block)
========================================= */

(function initCustomCursor() {
    try {

        // Skip on touch / small screens
        const isTouchDevice =
            window.matchMedia("(hover: none)").matches ||
            window.innerWidth <= 1024;

        if (isTouchDevice) return;

        const dot = document.getElementById("cursorDot");
        const ring = document.getElementById("cursorRing");

        if (!dot || !ring) {
            console.warn("Custom cursor elements not found");
            return;
        }

        let mouseX = -100;
        let mouseY = -100;

        let ringX = -100;
        let ringY = -100;

        document.addEventListener("mousemove", (e) => {

            mouseX = e.clientX;
            mouseY = e.clientY;

            dot.style.left = mouseX + "px";
            dot.style.top  = mouseY + "px";

            if (!document.body.classList.contains("cursor-ready")) {
                document.body.classList.add("cursor-ready");
            }
        });

        function animateRing() {

            ringX += (mouseX - ringX) * 0.15;
            ringY += (mouseY - ringY) * 0.15;

            ring.style.left = ringX + "px";
            ring.style.top  = ringY + "px";

            requestAnimationFrame(animateRing);
        }

        animateRing();

        const hoverSelector = "a, button, .btn, .nav-menu li a, .skill-card, .project-card, .certificate-card, .social-btn, .contact-item, .hero-socials a, .location-badge, input, textarea";

        document.addEventListener("mouseover", (e) => {
            if (e.target.closest(hoverSelector)) {
                document.body.classList.add("cursor-hover");
            }
        });

        document.addEventListener("mouseout", (e) => {
            if (e.target.closest(hoverSelector)) {
                document.body.classList.remove("cursor-hover");
            }
        });

        document.addEventListener("mousedown", (e) => {

            document.body.classList.add("cursor-click");

            const ripple = document.createElement("div");
            ripple.className = "click-ripple";
            ripple.style.left = e.clientX + "px";
            ripple.style.top  = e.clientY + "px";

            document.body.appendChild(ripple);

            setTimeout(() => ripple.remove(), 800);
        });

        document.addEventListener("mouseup", () => {
            document.body.classList.remove("cursor-click");
        });

        document.addEventListener("mouseleave", () => {
            document.body.classList.remove("cursor-ready");
        });

        document.addEventListener("mouseenter", () => {
            document.body.classList.add("cursor-ready");
        });

    } catch (e) {
        console.warn("Custom cursor failed:", e);
    }
})();


/* =========================================
   3. PROFILE IMAGE 3D TILT
========================================= */

(function initImageTilt() {
    try {

        const wrap = document.querySelector(".hero-image-wrap");
        const image = document.querySelector(".hero-image");

        if (!wrap || !image) return;

        if (window.matchMedia("(hover: none)").matches) return;

        wrap.addEventListener("mousemove", (e) => {

            const rect = wrap.getBoundingClientRect();

            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = ((x - centerX) / centerX) * 12;
            const rotateX = ((centerY - y) / centerY) * 12;

            image.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        wrap.addEventListener("mouseleave", () => {

            image.style.transform =
                "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
        });

    } catch (e) {
        console.warn("Image tilt failed:", e);
    }
})();


/* =========================================
   4. MOBILE HAMBURGER MENU
========================================= */

(function initHamburger() {
    try {

        const hamburger = document.getElementById("hamburger");
        const navMenu = document.getElementById("navMenu");

        if (!hamburger || !navMenu) return;

        const hamburgerIcon = hamburger.querySelector("i");

        hamburger.addEventListener("click", (e) => {

            e.stopPropagation();

            navMenu.classList.toggle("open");

            if (navMenu.classList.contains("open")) {
                hamburgerIcon.classList.replace("fa-bars", "fa-xmark");
            } else {
                hamburgerIcon.classList.replace("fa-xmark", "fa-bars");
            }
        });

        document.querySelectorAll(".nav-menu li a").forEach(link => {

            link.addEventListener("click", () => {

                navMenu.classList.remove("open");

                if (hamburgerIcon) {
                    hamburgerIcon.classList.replace("fa-xmark", "fa-bars");
                }
            });
        });

        document.addEventListener("click", (e) => {

            if (
                navMenu.classList.contains("open") &&
                !navMenu.contains(e.target) &&
                !hamburger.contains(e.target)
            ) {
                navMenu.classList.remove("open");
                hamburgerIcon.classList.replace("fa-xmark", "fa-bars");
            }
        });

    } catch (e) {
        console.warn("Hamburger failed:", e);
    }
})();


/* =========================================
   5. ACTIVE NAV LINK ON SCROLL
========================================= */

(function initActiveLink() {
    try {

        const sections = document.querySelectorAll("section[id]");
        const navLinks = document.querySelectorAll(".nav-link");

        function updateActiveLink() {

            const scrollY = window.pageYOffset;

            sections.forEach(section => {

                const sectionTop = section.offsetTop - 120;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute("id");

                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {

                    navLinks.forEach(link => {

                        link.classList.remove("active");

                        if (link.getAttribute("href") === `#${sectionId}`) {
                            link.classList.add("active");
                        }
                    });
                }
            });
        }

        window.addEventListener("scroll", updateActiveLink);
        window.addEventListener("load", updateActiveLink);

    } catch (e) {
        console.warn("Active link failed:", e);
    }
})();


/* =========================================
   6. SCROLL TO TOP
========================================= */

(function initScrollTop() {
    try {

        const scrollTopBtn = document.getElementById("scrollTop");

        if (!scrollTopBtn) return;

        window.addEventListener("scroll", () => {

            if (window.pageYOffset > 400) {
                scrollTopBtn.classList.add("show");
            } else {
                scrollTopBtn.classList.remove("show");
            }
        });

        scrollTopBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

    } catch (e) {
        console.warn("Scroll top failed:", e);
    }
})();


/* =========================================
   7. CONTACT FORM - EmailJS
========================================= */

(function initContactForm() {
    try {

        const contactForm = document.getElementById("contactForm");
        const formStatus = document.getElementById("formStatus");

        if (!contactForm || !formStatus) return;

        const EMAILJS_SERVICE_ID  = "service_p7fx9eq";
        const EMAILJS_TEMPLATE_ID = "template_w4lxo6n";

        contactForm.addEventListener("submit", async (e) => {

            e.preventDefault();

            const name    = document.getElementById("name").value.trim();
            const email   = document.getElementById("email").value.trim();
            const subject = document.getElementById("subject").value.trim();
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !subject || !message) {
                formStatus.textContent = "❌ Please fill in all fields.";
                formStatus.className = "form-status error";
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                formStatus.textContent = "❌ Please enter a valid email.";
                formStatus.className = "form-status error";
                return;
            }

            // Check if EmailJS is loaded
            if (typeof emailjs === "undefined") {
                formStatus.textContent = "⚠️ Email service not loaded. Please email me directly at saiful.tarif03@gmail.com";
                formStatus.className = "form-status error";
                return;
            }

            formStatus.textContent = "⏳ Sending message...";
            formStatus.className = "form-status";

            try {
                await emailjs.sendForm(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    contactForm
                );

                formStatus.textContent = "✅ Message sent successfully! I'll reply soon.";
                formStatus.className = "form-status success";

                contactForm.reset();

                setTimeout(() => {
                    formStatus.textContent = "";
                    formStatus.className = "form-status";
                }, 4000);

            } catch (error) {
                console.error("EmailJS Error:", error);
                formStatus.textContent = "❌ Something went wrong. Please try again.";
                formStatus.className = "form-status error";
            }
        });

    } catch (e) {
        console.warn("Contact form failed:", e);
    }
})();


/* =========================================
   8. SMOOTH SCROLL
========================================= */

(function initSmoothScroll() {
    try {

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {

            anchor.addEventListener("click", function (e) {

                const targetId = this.getAttribute("href");

                if (targetId === "#") return;

                const targetSection = document.querySelector(targetId);

                if (targetSection) {
                    e.preventDefault();

                    const offsetTop = targetSection.offsetTop - 70;

                    window.scrollTo({
                        top: offsetTop,
                        behavior: "smooth"
                    });
                }
            });
        });

    } catch (e) {
        console.warn("Smooth scroll failed:", e);
    }
})();


/* =========================================
   9. NAVBAR SHADOW
========================================= */

(function initNavbarShadow() {
    try {

        const navbar = document.querySelector("nav");

        if (!navbar) return;

        window.addEventListener("scroll", () => {

            if (window.pageYOffset > 50) {
                navbar.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.3)";
            } else {
                navbar.style.boxShadow = "none";
            }
        });

    } catch (e) {
        console.warn("Navbar shadow failed:", e);
    }
})();


/* =========================================
   10. FADE-IN ON SCROLL
========================================= */

(function initFadeIn() {
    try {

        const observerOptions = { threshold: 0.15 };

        const observer = new IntersectionObserver((entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";
                }
            });

        }, observerOptions);

        document.querySelectorAll("section:not(.hero)").forEach(section => {

            section.style.opacity = "0";
            section.style.transform = "translateY(30px)";
            section.style.transition = "opacity 0.8s ease, transform 0.8s ease";

            observer.observe(section);
        });

    } catch (e) {
        console.warn("Fade-in failed:", e);
    }
})();

/* =========================================
   11. PROJECT FILTERING
========================================= */
(function initProjectFilters() {
    try {
        const filterBtns = document.querySelectorAll(".filter-btn");
        const projectCards = document.querySelectorAll(".project-card");

        if (!filterBtns.length || !projectCards.length) return;

        filterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                filterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                const filterValue = btn.getAttribute("data-filter");

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute("data-category");

                    if (filterValue === "all" || cardCategory === filterValue) {
                        card.style.display = "flex";
                        setTimeout(() => {
                            card.style.opacity = "1";
                            card.style.transform = "translateY(0)";
                        }, 50);
                    } else {
                        card.style.opacity = "0";
                        card.style.transform = "translateY(20px)";
                        setTimeout(() => {
                            card.style.display = "none";
                        }, 300);
                    }
                });
            });
        });
    } catch (e) {
        console.warn("Project filter failed:", e);
    }
})();

/* =========================================
   12. CERTIFICATE FILTERING
========================================= */
(function initCertFilters() {
    try {
        const certFilterBtns = document.querySelectorAll(".cert-filter-btn");
        const certCards = document.querySelectorAll(".cert-item-card");

        if (!certFilterBtns.length || !certCards.length) return;

        certFilterBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                certFilterBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");

                const filterValue = btn.getAttribute("data-filter");

                certCards.forEach(card => {
                    const cardCategory = card.getAttribute("data-category");

                    if (filterValue === "all" || cardCategory === filterValue) {
                        card.style.display = "flex";
                        setTimeout(() => {
                            card.style.opacity = "1";
                            card.style.transform = "translateY(0)";
                        }, 50);
                    } else {
                        card.style.opacity = "0";
                        card.style.transform = "translateY(15px)";
                        setTimeout(() => {
                            card.style.display = "none";
                        }, 300);
                    }
                });
            });
        });
    } catch (e) {
        console.warn("Cert filters init error:", e);
    }
})();

/* =========================================
   13. SKILLS LIVE SEARCH FILTER
========================================= */
(function initSkillsSearch() {
    try {
        const searchInput = document.getElementById("skillsSearchInput");
        const clearBtn = document.getElementById("skillsSearchClear");
        const categoryCards = document.querySelectorAll(".skill-category-card");

        if (!searchInput || !categoryCards.length) return;

        function filterSkills() {
            const query = searchInput.value.trim().toLowerCase();
            
            if (clearBtn) {
                clearBtn.style.display = query ? "block" : "none";
            }

            categoryCards.forEach(card => {
                const chips = card.querySelectorAll(".skill-chip");
                let visibleCount = 0;

                chips.forEach(chip => {
                    const skillName = chip.querySelector(".chip-name")?.textContent.toLowerCase() || "";
                    const skillData = (chip.getAttribute("data-skill") || "").toLowerCase();
                    const isMatch = skillName.includes(query) || skillData.includes(query);

                    if (isMatch || !query) {
                        chip.style.display = "inline-flex";
                        visibleCount++;
                    } else {
                        chip.style.display = "none";
                    }
                });

                // Update category card visibility
                if (visibleCount > 0 || !query) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        }

        searchInput.addEventListener("input", filterSkills);

        if (clearBtn) {
            clearBtn.addEventListener("click", () => {
                searchInput.value = "";
                filterSkills();
                searchInput.focus();
            });
        }
    } catch (e) {
        console.warn("Skills search init error:", e);
    }
})();

/* =========================================
   13. RESEARCH & PUBLICATIONS SEARCH & CITE
========================================= */
(function initPublications() {
    try {
        const searchInput = document.getElementById("pubSearchInput");
        const clearBtn = document.getElementById("pubSearchClear");
        const countSpan = document.getElementById("pubVisibleCount");
        const emptyState = document.getElementById("pubEmptyState");
        const resetBtn = document.getElementById("pubResetFilterBtn");
        const cards = document.querySelectorAll(".pub-card");
        const modal = document.getElementById("bibtexModal");
        const modalCode = document.getElementById("bibtexContent");
        const modalClose = document.getElementById("bibtexCloseBtn");
        const modalCopy = document.getElementById("bibtexCopyBtn");

        if (searchInput && cards.length) {
            function filterPublications() {
                const query = (searchInput.value || "").trim().toLowerCase();
                let visible = 0;

                if (clearBtn) {
                    clearBtn.style.display = query ? "flex" : "none";
                }

                cards.forEach(card => {
                    const text = card.textContent.toLowerCase();
                    const keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
                    const publisher = (card.getAttribute("data-publisher") || "").toLowerCase();
                    const isMatch = !query || text.includes(query) || keywords.includes(query) || publisher.includes(query);

                    if (isMatch) {
                        card.style.display = "flex";
                        visible++;
                    } else {
                        card.style.display = "none";
                    }
                });

                if (countSpan) {
                    countSpan.textContent = visible;
                }

                if (emptyState) {
                    emptyState.style.display = visible === 0 ? "block" : "none";
                }
            }

            searchInput.addEventListener("input", filterPublications);

            if (clearBtn) {
                clearBtn.addEventListener("click", () => {
                    searchInput.value = "";
                    filterPublications();
                    searchInput.focus();
                });
            }

            if (resetBtn) {
                resetBtn.addEventListener("click", () => {
                    searchInput.value = "";
                    filterPublications();
                    searchInput.focus();
                });
            }
        }

        // BibTeX Citations Map (Portfolio Research)
        const citations = {
            "islam2024teacnn": `@article{islam2024teacnn,
  author    = {Islam, Md. Saiful},
  title     = {Deep Learning-Based Multi-Class Tea Leaf Disease Detection and Classification Using Convolutional Neural Networks},
  journal   = {Department of Computer Science & Engineering, East West University},
  year      = {2024},
  note      = {Flagship Capstone Research & Applied Deep Learning Model}
}`,
            "islam2024benchmark": `@article{islam2024benchmark,
  author    = {Islam, Md. Saiful},
  title     = {Comparative Benchmark of Lightweight Neural Backbones for In-Field Crop Health Monitoring},
  journal   = {Department of Computer Science & Engineering, East West University},
  year      = {2024},
  note      = {Exploratory Machine Learning Study & Edge Deployability Benchmarks}
}`
        };

        // Open BibTeX Modal
        document.querySelectorAll(".pub-btn-cite").forEach(btn => {
            btn.addEventListener("click", () => {
                const citeKey = btn.getAttribute("data-citation");
                const bibtex = citations[citeKey] || citations["islam2024teacnn"];

                if (modal && modalCode) {
                    modalCode.textContent = bibtex;
                    modal.style.display = "flex";
                    modal.setAttribute("aria-hidden", "false");
                    document.body.style.overflow = "hidden";
                }
            });
        });

        // Close Modal
        function closeModal() {
            if (modal) {
                modal.style.display = "none";
                modal.setAttribute("aria-hidden", "true");
                document.body.style.overflow = "";
            }
        }

        if (modalClose) {
            modalClose.addEventListener("click", closeModal);
        }

        if (modal) {
            modal.addEventListener("click", (e) => {
                if (e.target === modal) {
                    closeModal();
                }
            });
        }

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && modal && modal.style.display === "flex") {
                closeModal();
            }
        });

        // Copy Citation
        if (modalCopy && modalCode) {
            modalCopy.addEventListener("click", () => {
                const text = modalCode.textContent;
                navigator.clipboard.writeText(text).then(() => {
                    const originalHtml = modalCopy.innerHTML;
                    modalCopy.innerHTML = '<i class="fas fa-check"></i> Copied to Clipboard!';
                    modalCopy.style.background = "linear-gradient(135deg, #10b981 0%, #059669 100%)";
                    setTimeout(() => {
                        modalCopy.innerHTML = originalHtml;
                        modalCopy.style.background = "";
                    }, 2200);
                }).catch(() => {
                    modalCopy.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Failed to copy';
                    setTimeout(() => {
                        modalCopy.innerHTML = '<i class="fas fa-copy"></i> Copy to Clipboard';
                    }, 2000);
                });
            });
        }

    } catch (e) {
        console.warn("Publications init error:", e);
    }
})();
