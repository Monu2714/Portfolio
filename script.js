/* =========================================================
   MONU RAJBHAR - PORTFOLIO JAVASCRIPT
   Vanilla JavaScript
   ========================================================= */


/* =========================
   ELEMENTS
   ========================= */

const header = document.getElementById("header");

const menuToggle = document.getElementById("menuToggle");

const navWrapper = document.getElementById("navWrapper");

const navLinks = document.querySelectorAll(".nav-link");

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");

const typingText = document.getElementById("typingText");

const backToTop = document.getElementById("backToTop");

const currentYear = document.getElementById("currentYear");

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");


/* =========================
   CURRENT YEAR
   ========================= */

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


/* =========================
   MOBILE MENU
   ========================= */

if (menuToggle && navWrapper) {

    menuToggle.addEventListener("click", () => {

        const isOpen =
            navWrapper.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen
        );

    });


    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navWrapper.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        });

    });

}


/* =========================
   HEADER SCROLL EFFECT
   ========================= */

function updateHeader() {

    if (window.scrollY > 30) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    updateHeader,
    { passive: true }
);

updateHeader();


/* =========================
   ACTIVE NAVIGATION
   ========================= */

const sections = document.querySelectorAll(
    "main section[id]"
);


function updateActiveNavigation() {

    let currentSection = "";

    const scrollPosition =
        window.scrollY + 180;


    sections.forEach(section => {

        const sectionTop =
            section.offsetTop;

        const sectionHeight =
            section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (href === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

updateActiveNavigation();


/* =========================
   DARK / LIGHT THEME
   ========================= */

const savedTheme =
    localStorage.getItem("portfolio-theme");


function setTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    localStorage.setItem(
        "portfolio-theme",
        theme
    );


    if (theme === "dark") {

        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );

    } else {

        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );

    }

}


if (savedTheme) {

    setTheme(savedTheme);

} else {

    const prefersDark =
        window.matchMedia &&
        window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;

    setTheme(
        prefersDark ? "dark" : "light"
    );

}


themeToggle.addEventListener(
    "click",
    () => {

        const currentTheme =
            document.documentElement.getAttribute(
                "data-theme"
            );

        setTheme(
            currentTheme === "dark"
                ? "light"
                : "dark"
        );

    }
);


/* =========================
   TYPING EFFECT
   ========================= */

const typingWords = [
    ".NET Developer",
    "Software Developer",
    "Full Stack Developer"
];


let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeEffect() {

    const currentWord =
        typingWords[wordIndex];


    if (!deleting) {

        typingText.textContent =
            currentWord.substring(
                0,
                characterIndex + 1
            );

        characterIndex++;


        if (
            characterIndex ===
            currentWord.length
        ) {

            deleting = true;

            setTimeout(
                typeEffect,
                1700
            );

            return;

        }

    } else {

        typingText.textContent =
            currentWord.substring(
                0,
                characterIndex - 1
            );

        characterIndex--;


        if (characterIndex === 0) {

            deleting = false;

            wordIndex =
                (wordIndex + 1) %
                typingWords.length;

        }

    }


    setTimeout(
        typeEffect,
        deleting ? 50 : 90
    );

}


if (typingText) {
    typeEffect();
}


/* =========================
   SCROLL REVEAL
   ========================= */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "visible"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(element => {

    revealObserver.observe(element);

});


/* =========================
   BACK TO TOP
   ========================= */

function updateBackToTop() {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}


window.addEventListener(
    "scroll",
    updateBackToTop,
    { passive: true }
);


backToTop.addEventListener(
    "click",
    () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }
);


/* =========================
   FORM VALIDATION
   ========================= */

function showError(
    input,
    message
) {

    const formGroup =
        input.closest(".form-group");

    const errorMessage =
        formGroup.querySelector(
            ".error-message"
        );


    formGroup.classList.add("error");

    errorMessage.textContent =
        message;

}


function clearError(input) {

    const formGroup =
        input.closest(".form-group");

    const errorMessage =
        formGroup.querySelector(
            ".error-message"
        );


    formGroup.classList.remove("error");

    errorMessage.textContent = "";

}


function isValidEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        .test(email);

}


contactForm.addEventListener(
    "submit",
    event => {

        event.preventDefault();


        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        const subject =
            document.getElementById("subject");

        const message =
            document.getElementById("message");


        const inputs = [
            name,
            email,
            subject,
            message
        ];


        inputs.forEach(clearError);

        formStatus.textContent = "";

        formStatus.className =
            "form-status";


        let isValid = true;


        /* Name */

        if (name.value.trim().length < 2) {

            showError(
                name,
                "Please enter your name."
            );

            isValid = false;

        }


        /* Email */

        if (!email.value.trim()) {

            showError(
                email,
                "Please enter your email."
            );

            isValid = false;

        } else if (
            !isValidEmail(
                email.value.trim()
            )
        ) {

            showError(
                email,
                "Please enter a valid email."
            );

            isValid = false;

        }


        /* Subject */

        if (subject.value.trim().length < 3) {

            showError(
                subject,
                "Please enter a subject."
            );

            isValid = false;

        }


        /* Message */

        if (message.value.trim().length < 10) {

            showError(
                message,
                "Message must contain at least 10 characters."
            );

            isValid = false;

        }


        if (!isValid) {

            formStatus.textContent =
                "Please fix the highlighted fields.";

            formStatus.classList.add("error");

            return;

        }


        /*
         * IMPORTANT:
         *
         * No backend/email service is connected.
         * Therefore this form does NOT claim to send an email.
         */

        formStatus.textContent =
            "Form validated successfully. Connect a backend or email service to send this message.";

        formStatus.classList.add("success");


        /*
         * Keep the entered information for now.
         * Do not pretend the message was delivered.
         */

    }
);


/* =========================
   CLEAR FORM ERRORS
   ========================= */

document
    .querySelectorAll(
        "#contactForm input, #contactForm textarea"
    )
    .forEach(input => {

        input.addEventListener(
            "input",
            () => {

                clearError(input);

                formStatus.textContent = "";

                formStatus.className =
                    "form-status";

            }
        );

    });


/* =========================
   CLOSE MOBILE MENU ON ESC
   ========================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Escape" &&
            navWrapper.classList.contains("open")
        ) {

            navWrapper.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }
);