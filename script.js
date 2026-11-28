// Dr. Afra Askar Ibrahim — website scripts

// WhatsApp number used by the booking form (country code + number, no + or spaces)
const WHATSAPP_NUMBER = "919967850081";

// ---------- Mobile menu ----------
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the menu after tapping a link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  });
});

// ---------- Fade-in on scroll ----------
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el) => observer.observe(el));
} else {
  revealItems.forEach((el) => el.classList.add("is-visible"));
}

// ---------- Booking form → WhatsApp ----------
const form = document.getElementById("book-form");
const errorBox = document.getElementById("form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements["name"].value.trim();
  const phone = form.elements["phone"].value.trim();
  const clinic = form.elements["clinic"].value;
  const concern = form.elements["concern"].value.trim();

  if (!name || !phone) {
    errorBox.hidden = false;
    (name ? form.elements["phone"] : form.elements["name"]).focus();
    return;
  }
  errorBox.hidden = true;

  let message =
    "Hello Dr. Afra, I would like to book an appointment.\n\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Preferred clinic: " + clinic;

  if (concern) {
    message += "\nConcern: " + concern;
  }

  const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener");
});

// ---------- Current year in footer ----------
document.getElementById("year").textContent = new Date().getFullYear();
