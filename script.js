const header = document.getElementById("header");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const currentYear = document.getElementById("currentYear");

const setHeaderState = () => {
  header.classList.toggle("scrolled", window.scrollY > 60);
};

const closeMenu = () => {
  navLinks.classList.remove("open");
  hamburger.classList.remove("is-active");
  hamburger.setAttribute("aria-expanded", "false");
  hamburger.setAttribute("aria-label", "Abrir menú");
  header.classList.remove("menu-open");
};

const toggleMenu = () => {
  const isOpen = navLinks.classList.toggle("open");

  hamburger.classList.toggle("is-active", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
  hamburger.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  header.classList.toggle("menu-open", isOpen);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState);

hamburger.addEventListener("click", toggleMenu);

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("click", (event) => {
  const clickedOutsideNav = !navLinks.contains(event.target);
  const clickedOutsideButton = !hamburger.contains(event.target);

  if (navLinks.classList.contains("open") && clickedOutsideNav && clickedOutsideButton) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${(index % 4) * 0.08}s`;
    observer.observe(element);
  });
} else {
  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("in");
  });
}
