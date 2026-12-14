const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section");
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// mobile menu
function setMenu(isOpen) {
  navMenu.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", function () {
  setMenu(!navMenu.classList.contains("open"));
});

// close menu on link click
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});

// highlight the menu link for the section on screen
function highlightNav() {
  let currentId = "home";

  sections.forEach(function (section) {
    if (section.getBoundingClientRect().top <= 150) {
      currentId = section.id;
    }
  });

  // last section is short, so check for page end
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 2) {
    currentId = sections[sections.length - 1].id;
  }

  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
}

window.addEventListener("scroll", highlightNav);
highlightNav();

// form validation
function getError(field) {
  const value = field.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (field.id === "name" && value.length < 2) {
    return "Please enter your name (at least 2 characters).";
  }
  if (field.id === "email" && !emailPattern.test(value)) {
    return "Please enter a valid email address.";
  }
  if (field.id === "service" && value === "") {
    return "Please select a service.";
  }
  if (field.id === "message" && value.length < 10) {
    return "Your message should be at least 10 characters.";
  }
  return "";
}

function validateField(field) {
  const message = getError(field);

  document.getElementById(field.id + "Error").textContent = message;
  field.parentElement.classList.toggle("invalid", message !== "");
  field.setAttribute("aria-invalid", message !== "");

  return message === "";
}

const fields = form.querySelectorAll("input, select, textarea");

// recheck while typing
fields.forEach(function (field) {
  field.addEventListener("input", function () {
    formStatus.textContent = "";
    if (field.parentElement.classList.contains("invalid")) {
      validateField(field);
    }
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault(); // no page reload

  let firstInvalid = null;

  fields.forEach(function (field) {
    if (!validateField(field) && firstInvalid === null) {
      firstInvalid = field;
    }
  });

  if (firstInvalid) {
    formStatus.textContent = "";
    firstInvalid.focus();
    return;
  }

  // no backend yet, so nothing gets sent
  const name = document.getElementById("name").value.trim();
  form.reset();
  formStatus.textContent = "Thank you, " + name + "! Your details passed validation (demo form, nothing is sent).";
});

// pick the service in the form
document.querySelectorAll(".card-link").forEach(function (button) {
  button.addEventListener("click", function () {
    const select = document.getElementById("service");
    select.value = button.dataset.service;
    validateField(select);
    document.getElementById("contact").scrollIntoView();
  });
});

// message character count
const messageBox = document.getElementById("message");
const counter = document.getElementById("counter");

function updateCounter() {
  counter.textContent = messageBox.value.length + " / 500";
}

messageBox.addEventListener("input", updateCounter);
// wait for reset to clear the box
form.addEventListener("reset", function () {
  setTimeout(updateCounter, 0);
});

// back to top
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
  toTop.classList.toggle("show", window.scrollY > 500);
});

toTop.addEventListener("click", function () {
  window.scrollTo({ top: 0 });
});

// fade in on scroll
const allowMotion = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;

if (allowMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  });

  document.querySelectorAll(".card, .highlights li").forEach(function (item) {
    item.classList.add("reveal");
    observer.observe(item);
  });
}

// footer year
document.getElementById("year").textContent = new Date().getFullYear();
