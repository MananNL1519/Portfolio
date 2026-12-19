// ==========================================================
// Manan Lavangare - Portfolio
// Plain JavaScript. No libraries needed.
// ==========================================================

// ---------- 1. Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- 2. Light / dark theme ----------
const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  themeButton.firstElementChild.textContent = isDark ? "☾" : "☀";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
}

// Use the saved choice if there is one, otherwise default to dark
let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("theme") || "dark";
} catch (e) {
  // Some browsers block storage for local files; the default is fine
}
applyTheme(savedTheme);

themeButton.addEventListener("click", function () {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (e) {}
});

// ---------- 3. Mobile menu ----------
const menuButton = document.getElementById("menu-toggle");
const menu = document.getElementById("nav-menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menuButton.firstElementChild.textContent = open ? "✕" : "☰";
}

menuButton.addEventListener("click", function () {
  setMenu(!menu.classList.contains("open"));
});

// Close the menu after choosing a link, or when Escape is pressed
menu.addEventListener("click", function (event) {
  if (event.target.tagName === "A") setMenu(false);
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") setMenu(false);
});

// ---------- 4. Highlight the current section in the menu ----------
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

function highlightNav() {
  let currentId = "home";
  sections.forEach(function (section) {
    // A section counts as "current" once its top passes 40% of the screen height
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
      currentId = section.id;
    }
  });
  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
}

// ---------- 5. Back-to-top button ----------
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  backToTop.hidden = window.scrollY < 500;
  highlightNav();
});
highlightNav();

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0 });
});

// ---------- 6. Contact form (DEMONSTRATION ONLY) ----------
// This only checks the fields in the browser. Nothing is sent or stored
// until a database / server connection is added later.
const form = document.getElementById("contact-form");
const statusBox = document.getElementById("form-status");

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  document.getElementById(fieldId + "-error").textContent = message;
  field.setAttribute("aria-invalid", message ? "true" : "false");
}

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  statusBox.textContent = "";

  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();
  const message = form.elements["message"].value.trim();
  let valid = true;

  if (name.length < 2) {
    showError("name", "Enter your name (at least 2 characters).");
    valid = false;
  } else {
    showError("name", "");
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError("email", "Enter a valid email address, like name@example.com.");
    valid = false;
  } else {
    showError("email", "");
  }

  if (message.length < 10) {
    showError("message", "Write a message of at least 10 characters.");
    valid = false;
  } else {
    showError("message", "");
  }

  if (valid) {
    statusBox.textContent =
      "Demo only: your details look valid, but nothing was sent or saved. This form will work after database connectivity is added.";
    form.reset();
  }
});
