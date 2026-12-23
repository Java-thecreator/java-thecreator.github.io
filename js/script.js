// This file does three small jobs:
//   1. opens and closes the menu on phones
//   2. highlights the current section in the navigation
//   3. keeps the footer year up to date
// The page still works if JavaScript is turned off.

// Tells the CSS that JavaScript is running, so it can show the menu button.
document.documentElement.classList.add("js");

// ---------- 1. Mobile menu ----------
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#site-nav");

function setMenu(isOpen) {
  nav.classList.toggle("is-open", isOpen);
  menuButton.textContent = isOpen ? "Close" : "Menu";
  // aria-expanded tells screen readers whether the menu is open.
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

menuButton.addEventListener("click", () => {
  setMenu(!nav.classList.contains("is-open"));
});

// Close the menu after a link is chosen.
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    setMenu(false);
  }
});

// Close the menu with the Escape key and return focus to the button.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// ---------- 2. Current section ----------
const navLinks = nav.querySelectorAll("a");
const sections = document.querySelectorAll("main section[id]");

function markCurrentSection() {
  // The current section is the last one whose top has passed
  // a line 40% of the way down the screen.
  const line = window.innerHeight * 0.4;
  let currentId = sections[0].id;

  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= line) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === "#" + currentId) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", markCurrentSection, { passive: true });
window.addEventListener("resize", markCurrentSection);
markCurrentSection();

// ---------- 3. Footer year ----------
document.querySelector("#year").textContent = new Date().getFullYear();
