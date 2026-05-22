const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const faqItems = document.querySelectorAll(".faq-item");
const form = document.querySelector(".contact-form");

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("is-open", !isOpen);
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }
});

faqItems.forEach((item) => {
  item.addEventListener("click", () => {
    const isOpen = item.getAttribute("aria-expanded") === "true";
    faqItems.forEach((otherItem) => otherItem.setAttribute("aria-expanded", "false"));
    item.setAttribute("aria-expanded", String(!isOpen));
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = form.querySelector("button");
  button.textContent = "Inquiry ready";
  setTimeout(() => {
    button.textContent = "Send inquiry";
    form.reset();
  }, 1800);
});
