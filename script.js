const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const revealItems = document.querySelectorAll(".section, .trust-card, .hero-copy, .hero-panel");
const contactForm = document.querySelector("#contactForm");
const formNote = document.querySelector("#formNote");

if (menuToggle && header) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    header.classList.toggle("nav-open");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (!header || !menuToggle) return;
    header.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

revealItems.forEach((item) => item.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));

if (contactForm && formNote) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = contactForm.name.value.trim();
    const phone = contactForm.phone.value.trim();
    const message = contactForm.message.value.trim();
    const whatsappMessage = encodeURIComponent(
      `Hello, I want to book a demo class at Aastha Yoga and Naturopathy Centre.\n\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`
    );

    formNote.textContent = "Thanks! We’re redirecting you to WhatsApp so you can confirm your enquiry instantly.";
    window.open(`https://wa.me/919876543210?text=${whatsappMessage}`, "_blank", "noopener");
    contactForm.reset();
  });
}
