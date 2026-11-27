const header = document.querySelector(".site-header");
const container = document.getElementById("slideshow");
const slides = [...container.querySelectorAll(".slide")];
const dotsWrap = document.querySelector(".dots");
const currentSlide = document.getElementById("currentSlide");
const carouselToggle = document.getElementById("carouselToggle");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const DELAY = 6000;

let index = 0;
let timer = null;
let startX = null;
let manuallyPaused = reduceMotion;

const dots = slides.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Tampilkan slide ${i + 1}`);
    if (i === 0) dot.setAttribute("aria-current", "true");

    dot.addEventListener("click", () => {
        goTo(i);
        start();
    });

    dotsWrap.appendChild(dot);
    return dot;
});

function updateCounter() {
    currentSlide.textContent = String(index + 1).padStart(2, "0");
}

function goTo(n) {
    const target = (n + slides.length) % slides.length;
    if (target === index) return;

    slides[index].classList.remove("active");
    dots[index].classList.remove("active");
    dots[index].removeAttribute("aria-current");

    index = target;

    slides[index].classList.add("active");
    dots[index].classList.add("active");
    dots[index].setAttribute("aria-current", "true");
    updateCounter();
}

function next() {
    goTo(index + 1);
}

function prev() {
    goTo(index - 1);
}

function start() {
    stop();
    if (!manuallyPaused) {
        timer = setInterval(next, DELAY);
    }
}

function stop() {
    if (timer !== null) {
        clearInterval(timer);
        timer = null;
    }
}

function updateToggle() {
    carouselToggle.classList.toggle("is-paused", manuallyPaused);
    carouselToggle.setAttribute(
        "aria-label",
        manuallyPaused ? "Putar slideshow" : "Jeda slideshow"
    );
}

carouselToggle.addEventListener("click", () => {
    manuallyPaused = !manuallyPaused;
    updateToggle();

    if (manuallyPaused) {
        stop();
    } else {
        start();
    }
});

document.querySelector(".nav.next").addEventListener("click", () => {
    next();
    start();
});

document.querySelector(".nav.prev").addEventListener("click", () => {
    prev();
    start();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
        start();
    }

    if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
        start();
    }
});

container.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest("a, button")) return;

    startX = event.clientX;
    stop();
});

container.addEventListener("pointerup", (event) => {
    if (startX === null) return;

    const delta = event.clientX - startX;
    startX = null;

    if (Math.abs(delta) > 50) {
        delta < 0 ? next() : prev();
    }

    start();
});

container.addEventListener("pointercancel", () => {
    startX = null;
    start();
});

document.addEventListener("visibilitychange", () => {
    document.hidden ? stop() : start();
});

function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

function setMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    mobileMenu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);

    if (open) {
        mobileMenu.querySelector("a")?.focus();
    } else if (mobileMenu.contains(document.activeElement)) {
        menuToggle.focus();
    }
}

menuToggle.addEventListener("click", () => {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        setMenu(false);
        return;
    }

    // Jaga fokus tetap di dalam menu saat menu mobile terbuka
    if (event.key === "Tab" && mobileMenu.classList.contains("is-open")) {
        const focusable = [menuToggle, ...mobileMenu.querySelectorAll("a")];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});

// Tandai tautan navigasi sesuai bagian yang sedang terlihat
const navLinks = [...document.querySelectorAll('.nav-links a, .mobile-menu a[href^="#"]')];
const sectionIds = ["info", "aktivitas", "galeri", "tentang", "kontak"];

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                navLinks.forEach((link) => {
                    link.classList.toggle(
                        "is-active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            });
        },
        { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) sectionObserver.observe(section);
    });
}

updateToggle();
start();
