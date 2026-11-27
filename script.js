/* =========================================
   DUA-E-ILM COACHING CENTER - INTERACTIONS
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#navigation");
    const yearElement = document.getElementById("year");
    const backToTop = document.getElementById("backToTop");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // Automatic Copyright Year
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    // Mobile Navigation
    if (menuButton && navigation) {

        menuButton.addEventListener("click", () => {

            const isOpen = navigation.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

        });

        navigation.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", () => {

                navigation.classList.remove("open");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

        document.addEventListener("click", (event) => {

            if (
                !navigation.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {

                navigation.classList.remove("open");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        });

    }


    // Scroll Reveal Animations
    const revealTargets = document.querySelectorAll(
        ".hero-content, .hero-visual, .stats-grid > div, " +
        ".about-grid > *, .value-card, .founder-card, " +
        ".academics-grid > div, .academic-section > *, " +
        ".campus-card, .achievements-grid > *, " +
        ".faq-heading, .faq-item, .admission-form-card, .contact-card"
    );

    if (
        prefersReducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        revealTargets.forEach((element) => {
            element.classList.add("is-visible");
        });

    } else {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealTargets.forEach((element, index) => {

            element.classList.add("js-reveal");

            element.style.transitionDelay =
                `${Math.min(index % 4, 3) * 75}ms`;

            revealObserver.observe(element);

        });

    }


    // Animated Statistics
    const counters = document.querySelectorAll("[data-counter]");

    const animateCounter = (element) => {

        const target = Number(element.dataset.counter);

        const suffix = element.dataset.counterSuffix || "";

        if (!Number.isFinite(target)) return;

        if (prefersReducedMotion) {

            element.textContent =
                `${target.toLocaleString()}${suffix}`;

            return;

        }

        const duration = 1300;

        const startTime = performance.now();

        const update = (now) => {

            const progress = Math.min(
                (now - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            const current = Math.round(target * eased);

            element.textContent =
                `${current.toLocaleString()}${suffix}`;

            if (progress < 1) {
                requestAnimationFrame(update);
            }

        };

        requestAnimationFrame(update);

    };


    if (
        "IntersectionObserver" in window &&
        counters.length &&
        !prefersReducedMotion
    ) {

        const counterObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.55
            }
        );

        counters.forEach((counter) => {
            counterObserver.observe(counter);
        });

    } else {

        counters.forEach(animateCounter);

    }


    // Back To Top Button
    if (backToTop) {

        const toggleBackToTop = () => {

            backToTop.classList.toggle(
                "is-visible",
                window.scrollY > 450
            );

        };

        window.addEventListener(
            "scroll",
            toggleBackToTop,
            { passive: true }
        );

        toggleBackToTop();

        backToTop.addEventListener("click", () => {

            window.scrollTo({

                top: 0,

                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth"

            });

        });

    }


    // FAQ Accordion
    document.querySelectorAll(".faq-question").forEach((button) => {

        button.addEventListener("click", () => {

            const answer = button
                .closest(".faq-item")
                ?.querySelector(".faq-answer");

            const shouldOpen =
                button.getAttribute("aria-expanded") !== "true";


            document.querySelectorAll(".faq-question").forEach(
                (otherButton) => {

                    otherButton.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                    const otherAnswer = otherButton
                        .closest(".faq-item")
                        ?.querySelector(".faq-answer");

                    if (otherAnswer) {
                        otherAnswer.hidden = true;
                    }

                }
            );


            button.setAttribute(
                "aria-expanded",
                String(shouldOpen)
            );

            if (answer) {
                answer.hidden = !shouldOpen;
            }

        });

    });


    // Admission Enquiry Form
    const admissionForm = document.getElementById("admissionForm");

    const formFeedback = document.getElementById("formFeedback");


    if (admissionForm) {

        admissionForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!admissionForm.reportValidity()) return;


            const formData = new FormData(admissionForm);

            const studentName = String(
                formData.get("studentName") || ""
            ).trim();

            const guardianPhone = String(
                formData.get("guardianPhone") || ""
            ).trim();

            const studentClass = String(
                formData.get("studentClass") || ""
            ).trim();

            const campus = String(
                formData.get("preferredCampus") || "Not selected"
            );

            const message = String(
                formData.get("enquiryMessage") || ""
            ).trim();


            const lines = [

                "Assalam-o-Alaikum, I would like to enquire about admission at Dua-e-Ilm Coaching Center.",

                "",

                `Student name: ${studentName}`,

                `Parent / guardian contact: ${guardianPhone}`,

                `Class / grade: ${studentClass || "Not specified"}`,

                `Preferred campus: ${campus}`,

                `Question: ${message || "No additional question"}`

            ];


            const whatsappUrl =
                `https://wa.me/923472504025?text=${encodeURIComponent(
                    lines.join("\n")
                )}`;


            if (formFeedback) {

                formFeedback.textContent =
                    "Opening WhatsApp with your enquiry. Please review and press Send in WhatsApp.";

            }


            window.open(
                whatsappUrl,
                "_blank",
                "noopener,noreferrer"
            );

        });

    }

});