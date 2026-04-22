const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const newsletterForm = document.querySelector(".newsletter form");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = newsletterForm.querySelector("input");
  const button = newsletterForm.querySelector("button");

  button.textContent = "已订阅";
  input.value = "";

  window.setTimeout(() => {
    button.textContent = "订阅";
  }, 1800);
});
