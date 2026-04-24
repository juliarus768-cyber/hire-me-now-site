const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const page = document.body.dataset.page;
const currentYear = document.getElementById("current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if (siteNav) {
  const pageMap = {
    home: "index.html",
    about: "about.html",
    services: "services.html",
    process: "how-it-works.html",
    contact: "contact.html"
  };

  const activeHref = pageMap[page];

  if (activeHref) {
    siteNav.querySelectorAll("a").forEach((link) => {
      const href = link.getAttribute("href");
      if (href === activeHref) {
        link.classList.add("is-active");
      }
    });
  }
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const contactForm = document.querySelector("[data-contact-form]");
const formNote = document.querySelector("[data-form-note]");

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formNote.textContent = "Thanks. Your inquiry is ready to be connected to your preferred contact method.";
    contactForm.reset();
  });
}
