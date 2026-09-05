// =========================
// TYPING ANIMATION
// =========================

const typingText = document.getElementById("typing-text");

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
        textIndex++;

        if (textIndex === texts.length) {
            textIndex = 0;
        }

        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();
// =========================
// DARK / LIGHT MODE
// =========================

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌙";
    } else {
        themeToggle.textContent = "☀️";
    }

});