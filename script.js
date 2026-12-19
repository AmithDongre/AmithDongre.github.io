/* ===== MOBILE NAV ===== */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
    navLinks.classList.toggle("active", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

hamburger.addEventListener("click", () => {
    setMenu(!navLinks.classList.contains("active"));
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
});

/* ===== THEME TOGGLE ===== */
const toggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const moonSVG = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
const sunSVG  = `<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>`;

// The "light" class is applied by a small inline script in index.html
// (prevents a dark flash on load); here we only sync the icon.
if (document.body.classList.contains("light")) {
    themeIcon.innerHTML = sunSVG;
}

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const isLight = document.body.classList.contains("light");
    themeIcon.innerHTML = isLight ? sunSVG : moonSVG;
    try { localStorage.setItem("theme", isLight ? "light" : "dark"); } catch (e) {}
});

/* ===== SCROLL PROGRESS BAR ===== */
const progressBar = document.getElementById("scrollProgress");

let progressTicking = false;

function updateProgress() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    progressBar.style.width = progress + "%";
    progressTicking = false;
}

window.addEventListener("scroll", () => {
    if (!progressTicking) {
        progressTicking = true;
        requestAnimationFrame(updateProgress);
    }
}, { passive: true });

/* ===== ACTIVE NAV LINK ON SCROLL ===== */
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const observerOptions = {
    root: null,
    rootMargin: "-40% 0px -55% 0px",
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navItems.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.classList.add("active");
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => sectionObserver.observe(section));

/* ===== SCROLL REVEAL ===== */
const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            observer.unobserve(entry.target); // done with this section
        }
    });
}, { rootMargin: "0px 0px -100px 0px", threshold: 0 });

reveals.forEach(section => revealObserver.observe(section));

/* ===== TYPING ANIMATION ===== */
const phrases = [
    "Web Developer",
    "Prompt Engineer",
    "Python Enthusiast",
    "Problem Solver"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById("typingText");

function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typingEl.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingEl.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let delay = isDeleting ? 50 : 90;

    if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 1800; // pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 400; // pause before next phrase
    }

    setTimeout(type, delay);
}

// Respect "reduce motion" setting: show one phrase, no animation
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingEl.textContent = phrases[0];
} else {
    setTimeout(type, 600); // start after a short initial delay
}
