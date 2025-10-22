// HAMBURGER LOGIC

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

export const toggleMenu =  (active) => {
  hamburger.classList.toggle("active", active);
  navMenu.classList.toggle("active", active);
}

// Toggle on hamburger click
hamburger.addEventListener("click", () => {
  const isActive = !hamburger.classList.contains("active");
  toggleMenu(isActive);
});

// Close menu on nav link click
document
  .querySelectorAll(".nav-link")
  .forEach((link) => link.addEventListener("click", () => toggleMenu(false)));
