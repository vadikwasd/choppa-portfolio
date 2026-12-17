"use strict";

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const links = all("#nav a");
const pages = links.map(link => $(link.hash));
const mobile = window.matchMedia("(max-width: 960px)");
let language = "uk";
let currentPage;
let statusKey = "pending";

try {
  if (localStorage.getItem("choppa-language") === "en") language = "en";
} catch { /* Storage may be disabled in private browsing. */ }

const local = value => typeof value === "string" ? value : value[language];
const label = key => local(copy[key]);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const external = 'target="_blank" rel="noopener noreferrer"';
const brand = name => `<img src="./assets/icons/${name}.svg" alt="" width="20" height="20">`;
const list = items => items.map(local).join(" · ");

function heading(id) {
  return `<div class="page-heading">
    <h1>${label(id)}</h1>
    <p>${label(id + "Lead")}</p>
  </div>`;
}

function aboutPage() {
  return heading("about") + `
    <div class="profile-grid">
      <div class="profile-notes">
        <article>
          <h2>${label("education")}</h2>
          <p>${label("university")}</p>
          <p class="meta">${label("degree")}</p>
        </article>
        <article>
          <h2>${label("learning")}</h2>
          <p>${label("focus")}</p>
        </article>
        <article>
          <h2>${label("tools")}</h2>
          <p>${list(toolkit)}</p>
        </article>
      </div>
      <article class="experience">
        <h2>${label("experience")}</h2>
        <ul>${handsOn.map(item => `<li>${local(item)}</li>`).join("")}</ul>
      </article>
    </div>`;
}

function skillsPage() {
  const rows = skills.map(([name, level, description], index) => `
    <details data-index="${index}">
      <summary>
        <span>${local(name)}</span>
        <span class="meta">${label(level)}</span>
        ${icon("plus")}
      </summary>
      <p>${local(description)}</p>
    </details>`);
  const middle = Math.ceil(rows.length / 2);
  return heading("skills") + `<div class="skills-grid">
    <div>${rows.slice(0, middle).join("")}</div>
    <div>${rows.slice(middle).join("")}</div>
  </div>`;
}

function cyberPage() {
  return heading("cyber") + `<div class="topic-grid">
    ${topics.map(([name, rows]) => `
      <article>
        <h2>${local(name)}</h2>
        <ul>${rows.map(([topic, key]) => `
          <li><span>${local(topic)}</span><span class="meta ${key}">${label(key)}</span></li>`
        ).join("")}</ul>
      </article>`
    ).join("")}
  </div>`;
}

function projectsPage() {
  return heading("projects") + `<div class="projects-list">
    ${projects.map(project => `
      <article>
        <div class="project-title">
          <p class="meta">${local(project.type)}</p>
          <h2>${local(project.title)}</h2>
        </div>
        <div class="project-body">
          <p>${local(project.text)}</p>
          <p class="meta">${list(project.tech)}</p>
        </div>
        ${project.code || project.demo ? `<div class="project-links">
          ${project.code ? `<a href="${project.code}" ${external}>${label("code")}${icon("external")}</a>` : ""}
          ${project.demo ? `<a href="${project.demo}" ${external}>${label("demo")}${icon("external")}</a>` : ""}
        </div>` : ""}
      </article>`
    ).join("")}
  </div>`;
}

function socialsPage() {
  return heading("socials") + `<div class="social-grid">
    ${socials.map(([name, image, user, url]) => `
      <a href="${url}" ${external}>
        ${brand(image)}
        <span><strong>${name}</strong><span class="meta">${user}</span></span>
        ${icon("external")}
      </a>`
    ).join("")}
  </div>`;
}

function updateTitle() {
  document.title = "CHOPPA — " + label(currentPage === "home" ? "title" : currentPage);
}

function translate() {
  document.documentElement.lang = language;
  $('meta[name="description"]').content = label("description");
  all("[data-lang]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  });
  all("[data-text]").forEach(el => { el.textContent = label(el.dataset.text); });
  all("[data-label]").forEach(el => el.setAttribute("aria-label", label(el.dataset.label)));
  $("[data-avatar]").alt = label("avatar");

  // Restore any skill rows the visitor opened before switching languages.
  const open = all("details[open]").map(row => row.dataset.index);
  $("#about").innerHTML = aboutPage();
  $("#skills").innerHTML = skillsPage();
  $("#cyber").innerHTML = cyberPage();
  $("#projects").innerHTML = projectsPage();
  $("#socials").innerHTML = socialsPage();
  open.forEach(index => { $(`details[data-index="${index}"]`).open = true; });
  $(".quick").innerHTML = socials.slice(0, 4).map(([name, image, , url]) =>
    `<a href="${url}" ${external} aria-label="${name}">${brand(image)}</a>`
  ).join("");
  all('a[target="_blank"]').forEach(a => {
    a.title = (a.getAttribute("aria-label") || a.textContent.trim()) + " · " + label("newTab");
  });
  $("#discord-link").title = "Discord · " + label("newTab");
  renderStatus();
  if (currentPage) updateTitle();
}

all("[data-lang]").forEach(button => {
  button.addEventListener("click", () => {
    if (button.dataset.lang === language) return;
    language = button.dataset.lang;
    try { localStorage.setItem("choppa-language", language); } catch { /* optional */ }
    translate();
  });
});

// Native hash links keep deep links and the browser's Back and Forward buttons working.
function setMenu(open) {
  $("#toggle").setAttribute("aria-expanded", String(open));
  $("#toggle use").setAttribute("href", open ? "#close" : "#menu");
  $("#nav").classList.toggle("open", open);
}

$("#toggle").addEventListener("click", () => setMenu(!$("#nav").classList.contains("open")));
mobile.addEventListener("change", () => setMenu(false));
document.addEventListener("click", event => {
  if (!event.target.closest(".bar") || event.target.closest(".bar a")) setMenu(false);
});
document.addEventListener("focusin", event => {
  if (!event.target.closest(".bar")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && $("#nav").classList.contains("open")) {
    setMenu(false);
    $("#toggle").focus();
  }
});
$(".skip").addEventListener("click", event => {
  event.preventDefault();
  $("#main").focus();
});

function navigate() {
  const id = location.hash.slice(1);
  const nextPage = pages.find(page => page.id === id) || $("#home");
  const initialVisit = !currentPage;
  currentPage = nextPage.id;
  pages.forEach(page => { page.hidden = page !== nextPage; });
  links.forEach(link => {
    if (link.hash === "#" + currentPage) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  setMenu(false);
  updateTitle();
  if (!initialVisit) $("#main").focus({ preventScroll: true });
  window.scrollTo(0, 0);
  syncStatus();
}

// Only the personal Discord status is used. Stop polling outside the visible home view.
let timer;
let request;
function renderStatus() {
  const el = $("#presence");
  el.dataset.status = statusKey;
  el.textContent = label(statusKey);
}

async function syncStatus() {
  clearTimeout(timer);
  request?.abort();
  if (document.hidden || currentPage !== "home") return;

  const controller = new AbortController();
  request = controller;
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch("https://api.lanyard.rest/v1/users/" + discordId, {
      signal: controller.signal, cache: "no-store", referrerPolicy: "no-referrer"
    });
    if (!response.ok) throw new Error("HTTP error");
    const data = await response.json();
    const status = data.data?.discord_status;
    if (!data.success || !["online", "idle", "dnd", "offline"].includes(status)) {
      throw new Error("Invalid status");
    }
    if (controller === request) statusKey = status;
  } catch {
    if (controller === request && currentPage === "home" && !document.hidden) {
      statusKey = "unavailable";
    }
  } finally {
    clearTimeout(timeout);
    if (controller === request && currentPage === "home" && !document.hidden) {
      renderStatus();
      timer = setTimeout(syncStatus, 30000);
    }
  }
}

// The text layer follows the light and dark areas of the original picture via CSS.
// No animation loop, canvas permission or second image file is required.
function buildAscii() {
  const chars = "01#@/%<>*+_{}[]=";
  const rows = [];
  for (let row = 0; row < 60; row++) {
    let line = "";
    for (let col = 0; col < 104; col++) {
      line += chars[Math.floor(Math.random() * chars.length)];
    }
    rows.push(line);
  }
  $(".ascii").textContent = rows.join("\n");
}

$("#ascii").addEventListener("click", event => {
  if (!$(".ascii").textContent) buildAscii();
  const enabled = $(".art").classList.toggle("as-text");
  event.currentTarget.setAttribute("aria-checked", String(enabled));
});

$("#year").textContent = new Date().getFullYear();
translate();
navigate();
window.addEventListener("hashchange", navigate);
document.addEventListener("visibilitychange", syncStatus);

