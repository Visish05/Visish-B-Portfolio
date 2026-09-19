const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.classList.toggle("active", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Typewriter intro
const typedText = document.querySelector("#typed-text");
const phrases = [
  "whoami",
  "analyze --threats",
  "learn --continuously",
  "secure --systems"
];

if (typedText) {
  if (prefersReducedMotion) {
    typedText.textContent = "secure --systems";
  } else {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const type = () => {
      const current = phrases[phraseIndex];

      if (!deleting) {
        charIndex++;
        typedText.textContent = current.slice(0, charIndex);

        if (charIndex === current.length) {
          deleting = true;
          setTimeout(type, 1200);
          return;
        }
      } else {
        charIndex--;
        typedText.textContent = current.slice(0, charIndex);

        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }

      setTimeout(type, deleting ? 38 : 75);
    };

    setTimeout(type, 450);
  }
}

// Reveal on scroll
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
    observer.observe(el);
  });
} else {
  revealElements.forEach((el) => el.classList.add("visible"));
}

// Soft cursor glow
const glow = document.querySelector(".cursor-glow");
if (glow && window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion) {
  window.addEventListener("pointermove", (event) => {
    glow.style.opacity = "1";
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });

  document.documentElement.addEventListener("mouseleave", () => {
    glow.style.opacity = "0";
  });
}

// Subtle card tilt
const tiltCard = document.querySelector(".tilt-card");
if (tiltCard && window.matchMedia("(pointer: fine)").matches && !prefersReducedMotion) {
  tiltCard.addEventListener("pointermove", (event) => {
    const rect = tiltCard.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltCard.style.transform = `rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  });

  tiltCard.addEventListener("pointerleave", () => {
    tiltCard.style.transform = "";
  });
}

// Active nav section
const sections = [...document.querySelectorAll("main section[id]")];
const navAnchors = [...document.querySelectorAll(".nav-links a[href^='#']")];

window.addEventListener("scroll", () => {
  let current = "";
  const y = window.scrollY + 180;

  sections.forEach((section) => {
    if (section.offsetTop <= y) current = section.id;
  });

  navAnchors.forEach((link) => {
    const active = link.getAttribute("href") === `#${current}`;
    link.style.color = active ? "var(--text)" : "";
  });
}, { passive: true });
