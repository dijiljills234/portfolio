document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("loading");

  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.classList.remove("loading");
    }, 450);
  });

  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];

  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    backToTop.classList.toggle("show", window.scrollY > 500);

    let current = "home";
    const offset = window.scrollY + 180;
    sections.forEach(section => {
      if (offset >= section.offsetTop) current = section.id;
    });
    links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });

  links.forEach(link => link.addEventListener("click", closeMenu));

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  const glow = document.querySelector(".cursor-glow");
  window.addEventListener("pointermove", (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  function setError(id, message) {
    document.getElementById(id).textContent = message;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    let valid = true;

    setError("nameError", "");
    setError("emailError", "");
    setError("messageError", "");
    status.textContent = "";

    if (!name.value.trim()) {
      setError("nameError", "Please enter your name.");
      valid = false;
    }

    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setError("emailError", "Please enter a valid email.");
      valid = false;
    }

    if (!message.value.trim() || message.value.trim().length < 10) {
      setError("messageError", "Please enter at least 10 characters.");
      valid = false;
    }

    if (!valid) return;

    status.textContent = "Thanks! Your message has been prepared. Please connect with me through email or LinkedIn.";
    form.reset();
  });

  document.querySelectorAll(".project-link").forEach(link => {
    link.addEventListener("click", (event) => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Placeholder link — replace # with your GitHub or Live Demo URL.");
      }
    });
  });

  document.querySelectorAll(".placeholder-btn").forEach(button => {
    button.addEventListener("click", () => {
      alert("Placeholder — add your certificate or achievement details here.");
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (event) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
});
