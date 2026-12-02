const EMAIL = "asadnazir289@gmail.com";
const TITLES = {
  Home: "Asad Nazir — Mobile App Developer",
  Resume: "Resume — Asad Nazir",
  Portfolio: "Portfolio — Asad Nazir",
  Contact: "Contact — Asad Nazir",
};
const LONG = {
  Native: "Native Android",
  KMP: "Kotlin Multiplatform for Android and iOS",
  Flutter: "Flutter",
};

const navButtons = [...document.querySelectorAll(".vc-nav-link")];

function details(title, category) {
  if (title === "iRent App") {
    return {
      summary:
        "Native Android app for houses, flats, and hostels available to rent. The UI follows MVVM.",
      points: [
        "Native Android",
        "MVVM architecture",
        "Rental listings for houses, flats, and hostels",
        "AI used while building the project",
      ],
    };
  }
  const long = LONG[category] || category;
  return {
    summary: `${title} is a ${long} project, structured with MVVM.`,
    points: [long, "MVVM architecture", "AI used while building the project"],
  };
}

function show(name) {
  const html = window.PORTFOLIO_SECTIONS[name];
  const current = document.getElementById("section-root");
  if (!html || !current) return;
  const dialog = document.getElementById("project-dialog");
  if (dialog?.open) dialog.close();
  current.outerHTML = html;
  const next = document.querySelector("article.vc-article");
  next.id = "section-root";
  document.title = TITLES[name];
  navButtons.forEach((button) => {
    const active = button.textContent.trim() === name;
    button.classList.toggle("is-active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  if (location.hash !== `#${name.toLowerCase()}`) {
    history.replaceState(null, "", `#${name.toLowerCase()}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openProject(button) {
  const title = button.querySelector("h3")?.textContent.trim() || "Project";
  const category = button.querySelector("p")?.textContent.trim() || "";
  const info = details(title, category);
  document.getElementById("dialog-title").textContent = title;
  document.getElementById("dialog-summary").textContent = info.summary;
  const list = document.getElementById("dialog-points");
  list.replaceChildren(
    ...info.points.map((point) => {
      const item = document.createElement("li");
      item.textContent = point;
      return item;
    })
  );
  document.getElementById("project-dialog").showModal();
}

function applyPortfolioFilter() {
  const article = document.getElementById("section-root");
  if (!article || article.getAttribute("aria-labelledby") !== "portfolio-title") return;
  const query = (article.querySelector("#project-search")?.value || "").trim().toLowerCase();
  const category =
    article.querySelector("#project-filter")?.value ||
    article.querySelector(".vc-filters button.is-active")?.textContent.trim() ||
    "All";
  let visible = 0;
  article.querySelectorAll(".vc-project").forEach((card) => {
    const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
    const cardCategory = card.querySelector("p")?.textContent.trim() || "";
    const match =
      (category === "All" || cardCategory === category) &&
      (!query || title.includes(query));
    card.classList.toggle("is-hidden", !match);
    if (match) visible += 1;
  });
  const count = article.querySelector(".vc-count");
  if (count) count.textContent = `${visible} project${visible === 1 ? "" : "s"}`;
}

function fieldError(label, message) {
  let error = label.querySelector(".vc-error");
  if (!message) {
    error?.remove();
    label.querySelector("input, textarea")?.setAttribute("aria-invalid", "false");
    return;
  }
  if (!error) {
    error = document.createElement("p");
    error.className = "vc-error";
    label.append(error);
  }
  error.textContent = message;
  label.querySelector("input, textarea")?.setAttribute("aria-invalid", "true");
}

document.querySelector(".vc-navbar").addEventListener("click", (event) => {
  const button = event.target.closest(".vc-nav-link");
  if (!button) return;
  show(button.textContent.trim());
});

document.querySelector(".vc-topbar-contact")?.addEventListener("click", () => show("Contact"));

document.querySelector(".vc-more")?.addEventListener("click", () => {
  const sidebar = document.querySelector(".vc-sidebar");
  const open = sidebar.classList.toggle("is-open");
  const button = document.querySelector(".vc-more");
  button.setAttribute("aria-expanded", String(open));
  button.querySelector(".vc-more-label").textContent = open ? "Hide contacts" : "Show contacts";
});

document.querySelector(".vc-content").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button || button.classList.contains("vc-nav-link")) return;
  const label = button.textContent.trim();
  if (label === "View selected work" || label === "All 50 projects") {
    show("Portfolio");
    return;
  }
  if (label === "Start a conversation" || label === "Contact") {
    show("Contact");
    return;
  }
  if (button.classList.contains("vc-project")) {
    openProject(button);
    return;
  }
  if (button.closest(".vc-filters")) {
    const article = document.getElementById("section-root");
    article.querySelectorAll(".vc-filters button").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    const select = article.querySelector("#project-filter");
    if (select) select.value = label;
    applyPortfolioFilter();
  }
});

document.querySelector(".vc-content").addEventListener("input", (event) => {
  if (event.target.id === "project-search") applyPortfolioFilter();
});

document.querySelector(".vc-content").addEventListener("change", (event) => {
  if (event.target.id !== "project-filter") return;
  const article = document.getElementById("section-root");
  article.querySelectorAll(".vc-filters button").forEach((item) => {
    const active = item.textContent.trim() === event.target.value;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  applyPortfolioFilter();
});

document.querySelector(".vc-content").addEventListener("submit", (event) => {
  const form = event.target;
  if (!form.classList.contains("vc-form")) return;
  event.preventDefault();
  const name = form.querySelector('input[autocomplete="name"]');
  const email = form.querySelector('input[type="email"]');
  const message = form.querySelector("textarea");
  const nameLabel = name.closest("label");
  const emailLabel = email.closest("label");
  const messageLabel = message.closest("label");
  const nameError = name.value.trim().length < 2 ? "Add your name." : "";
  const emailError = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
    ? ""
    : "Enter a valid email so I know who to reply to.";
  const messageError =
    message.value.trim().length < 12 ? "Write a short note — at least a sentence." : "";
  fieldError(nameLabel, nameError);
  fieldError(emailLabel, emailError);
  fieldError(messageLabel, messageError);
  if (nameError || emailError || messageError) return;
  const subject = encodeURIComponent(`Portfolio inquiry from ${name.value.trim()}`);
  const body = encodeURIComponent(
    `${message.value.trim()}\n\nFrom: ${name.value.trim()} <${email.value.trim()}>`
  );
  const status = form.querySelector(".vc-status");
  if (status) status.textContent = "Opening your email app…";
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
});

const initial = (location.hash || "#home").slice(1);
const start = ["home", "resume", "portfolio", "contact"].includes(initial)
  ? initial[0].toUpperCase() + initial.slice(1)
  : "Home";
show(start);
