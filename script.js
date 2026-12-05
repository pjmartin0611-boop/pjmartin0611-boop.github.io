// ===== Data: array of objects (projects) =====
const projects = [
  {
    title: "PC Repair and Troubleshooting Guide",
    description: "A step-by-step guide for diagnosing common computer problems.",
    image: "images/project1.jpg",
    alt: "Title card reading PC Repair Guide, Sample Project",
    label: "Sample Project"
  },
  {
    title: "Home Network Setup",
    description: "Planning and configuring a small home network.",
    image: "images/project2.jpg",
    alt: "Title card reading Home Network Setup, Sample Project",
    label: "Sample Project"
  },
  {
    title: "Portfolio Website",
    description: "The responsive, accessible site you are viewing right now.",
    image: "images/project3.jpg",
    alt: "Title card reading Portfolio Website, Real Project",
    label: "Real Project"
  }
];

// ===== Reusable function (with parameter): build one project card =====
function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "card";

  const img = document.createElement("img");
  img.src = project.image;
  img.alt = project.alt;
  img.width = 800;
  img.height = 450;
  img.loading = "lazy"; // lazy-load below-the-fold images

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h3");
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.textContent = project.description;

  const tag = document.createElement("span");
  tag.className = "tag";
  tag.textContent = project.label;

  body.append(title, desc, tag);
  card.append(img, body);
  return card;
}

// ===== Render projects dynamically with a loop =====
function renderProjects() {
  const gallery = document.getElementById("project-gallery");
  if (!gallery) return;
  for (const project of projects) {
    gallery.appendChild(createProjectCard(project));
  }
}

// ===== Mobile menu (aria-expanded) =====
function setupMenu() {
  const button = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-menu");
  if (!button || !menu) return;

  function setMenu(open) {
    menu.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    button.textContent = open ? "Close" : "Menu";
  }

  button.addEventListener("click", function () {
    const isOpen = button.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
  });

  // Close the menu after choosing a link
  menu.addEventListener("click", function (event) {
    if (event.target.tagName === "A") setMenu(false);
  });

  // Escape closes the menu and returns focus to the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      button.focus();
    }
  });

  // Reset when resizing up to tablet/desktop
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) setMenu(false);
  });
}

// ===== Dark / light theme toggle =====
function setTheme(theme) {
  const button = document.getElementById("theme-toggle");
  document.documentElement.setAttribute("data-theme", theme);
  if (button) {
    const isDark = theme === "dark";
    button.setAttribute("aria-pressed", String(isDark));
    button.textContent = isDark ? "Light mode" : "Dark mode";
  }
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {
    /* storage unavailable: ignore */
  }
}

function setupTheme() {
  const button = document.getElementById("theme-toggle");
  if (!button) return;
  let saved = "light";
  try {
    saved = localStorage.getItem("theme") || "light";
  } catch (e) {
    /* ignore */
  }
  setTheme(saved);
  button.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });
}

// ===== JSON demo: stringify and parse =====
function setupJsonDemo() {
  const button = document.getElementById("json-button");
  const output = document.getElementById("json-output");
  if (!button || !output) return;

  button.addEventListener("click", function () {
    const jsonText = JSON.stringify(projects, null, 2); // object -> string
    const parsed = JSON.parse(jsonText);                // string -> object
    output.textContent =
      "// JSON.stringify() result:\n" + jsonText +
      "\n\n// JSON.parse() result: " + parsed.length +
      " projects restored. First project: " + parsed[0].title;
  });
}

// ===== Contact form validation =====
function showError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const error = document.getElementById(fieldId + "-error");
  const wrapper = input.closest(".field");
  error.textContent = message;
  wrapper.classList.toggle("invalid", message !== "");
  input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
  return message === "";
}

function setupForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // no server: validate only

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const topic = document.getElementById("topic").value;
    const message = document.getElementById("message").value.trim();
    const agree = document.getElementById("agree").checked;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const results = [
      showError("name", name.length < 2 ? "Please enter your name (at least 2 characters)." : ""),
      showError("email", !emailPattern.test(email) ? "Please enter a valid email address, like name@example.com." : ""),
      showError("topic", topic === "" ? "Please choose a reason for contacting me." : ""),
      showError("message", message.length < 10 ? "Your message must be at least 10 characters." : ""),
      showError("agree", !agree ? "Please check the box to continue." : "")
    ];

    if (results.every(Boolean)) {
      status.textContent = "Thank you, " + name + "! Your message passed validation. (Demo only: nothing was sent.)";
      status.className = "status success";
      form.reset();
    } else {
      status.textContent = "Please fix the errors above and try again.";
      status.className = "status fail";
      // Move focus to the first invalid field
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
    }
  });
}

// ===== Start everything =====
document.addEventListener("DOMContentLoaded", function () {
  const yearSpan = document.getElementById("year");
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  renderProjects();
  setupMenu();
  setupTheme();
  setupJsonDemo();
  setupForm();
});