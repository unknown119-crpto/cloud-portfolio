document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  const closeNav = () => {
    navToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("open");
  };

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    primaryNav.classList.toggle("open");
  });
  navLinks.forEach((link) => link.addEventListener("click", closeNav));
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".site-header") && primaryNav.classList.contains("open")) closeNav();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeNav(); });

  // Active nav link and scroll progress
  const sections = document.querySelectorAll("main section[id]");
  const progress = document.getElementById("progress-bar");
  const backToTop = document.getElementById("back-to-top");
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = max > 0 ? `${(y / max) * 100}%` : "0%";
    backToTop.classList.toggle("show", y > 500);
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      const active = y >= top && y < top + section.offsetHeight;
      const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
      if (link) link.classList.toggle("active", active);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Scroll reveal
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Typing effect
  const words = ["IT Student", "Web Developer", "Frontend Developer", "Python Developer"];
  const typedEl = document.getElementById("typed-text");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typedEl) {
    if (reduceMotion) {
      typedEl.textContent = words[0];
    } else {
      let w = 0, c = 0, deleting = false;
      const tick = () => {
        const word = words[w];
        typedEl.textContent = word.slice(0, c);
        let delay = deleting ? 45 : 90;
        if (!deleting && c === word.length) { delay = 1600; deleting = true; }
        else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
        c += deleting ? -1 : 1;
        setTimeout(tick, delay);
      };
      tick();
    }
  }

  // Copy email
  const copyBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("amajidhp2@gmail.com");
        copyFeedback.textContent = "Email copied!";
      } catch {
        copyFeedback.textContent = "Email: amajidhp2@gmail.com";
      }
      setTimeout(() => { copyFeedback.textContent = ""; }, 3000);
    });
  }

  // Contact form via mailto
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const message = document.getElementById("sender-message").value.trim();
      if (!name || !email || !message) {
        formStatus.textContent = "Please complete all fields before sending.";
        return;
      }
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      formStatus.textContent = "Opening your email client...";
      window.location.href = `mailto:amajidhp2@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  document.getElementById("current-year").textContent = String(new Date().getFullYear());
});
