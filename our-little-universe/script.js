document.title = "Two stories, Infinite Memories";

const $ = selector => document.querySelector(selector);
const toast = (message) => {
  const element = $("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => element.classList.remove("show"), 2200);
};

const themeButton = $("#theme-button");
const savedTheme = localStorage.getItem("anniversary-theme");
if (savedTheme === "night") document.body.classList.add("night");
themeButton.textContent = document.body.classList.contains("night") ? "☀" : "☾";
themeButton.addEventListener("click", () => {
  const isNight = document.body.classList.toggle("night");
  localStorage.setItem("anniversary-theme", isNight ? "night" : "day");
  themeButton.textContent = isNight ? "☀" : "☾";
  themeButton.setAttribute("aria-label", isNight ? "Switch to day mode" : "Switch to night mode");
  toast(isNight ? "Night mode is on ✦" : "Day mode is on ♡");
});

const backgroundMusic = $("#background-music");
const startBackgroundMusic = () => {
  backgroundMusic.play().then(() => {
    ["pointerdown", "keydown", "touchstart"].forEach(eventName => {
      window.removeEventListener(eventName, startBackgroundMusic);
    });
  }).catch(() => {
    // Audible autoplay can be blocked until the visitor interacts with the page.
  });
};
["pointerdown", "keydown", "touchstart"].forEach(eventName => {
  window.addEventListener(eventName, startBackgroundMusic, { passive: true });
});
startBackgroundMusic();

// Anniversary countdown: January 1, 2027 at midnight (local device time).
const anniversary = new Date(2027, 0, 1, 0, 0, 0);
const countdownCard = document.querySelector(".countdown");

function updateCountdown() {
  const now = new Date();
  const distance = anniversary.getTime() - now.getTime();
  const note = document.getElementById("countdown-note");

  const celebrating = distance <= 0;
  const time = Math.abs(distance);
  countdownCard.classList.toggle("celebrating", celebrating);
  note.innerHTML = celebrating
    ? `Happy 2nd Anniversary! <em>Here's to our forever.</em>`
    : "Until January 1, 2027 — our second anniversary ♡";

  if (false) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    note.textContent = "Happy second anniversary! Here's to our forever. ♡";
    return;
  }

  const days = Math.floor(time / (1000 * 60 * 60 * 24));
  const hours = Math.floor((time / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((time / (1000 * 60)) % 60);
  const seconds = Math.floor((time / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

document.getElementById("surprise-button").addEventListener("click", () => {
  const message = document.getElementById("surprise-message");
  message.hidden = false;
  document.getElementById("surprise-button").textContent = "A little gift for you ♡";
  document.getElementById("surprise-button").disabled = true;
  message.scrollIntoView({ behavior: "smooth", block: "center" });
});

const giftBox = document.getElementById("gift-box");
giftBox.addEventListener("click", () => {
  const isOpen = giftBox.classList.toggle("is-open");
  giftBox.setAttribute("aria-expanded", String(isOpen));
  giftBox.setAttribute("aria-label", isOpen ? "Close the gift" : "Open the gift");
});

const modal = $("#memory-modal");
const modalTitle = $("#memory-modal-title");
const modalImage = $("#memory-modal-image");
let previouslyFocusedCard = null;
const closeModal = () => {
  modal.hidden = true;
  document.documentElement.classList.remove("modal-open");
  document.body.classList.remove("modal-open");
  previouslyFocusedCard?.focus();
};
document.querySelectorAll(".interactive-card").forEach(card => {
  const open = () => {
    const image = card.querySelector("img");
    if (!image) return;
    previouslyFocusedCard = card;
    modalTitle.textContent = card.dataset.memory;
    modalImage.src = image.currentSrc || image.src;
    modalImage.alt = image.alt || card.dataset.memory;
    modal.hidden = false;
    document.documentElement.classList.add("modal-open");
    document.body.classList.add("modal-open");
    $("#modal-close").focus();
  };
  card.addEventListener("click", open);
  card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } });
});
$("#modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && !modal.hidden) closeModal(); });

document.querySelectorAll(".reason-card").forEach(card => {
  const love = () => { card.classList.toggle("is-loved"); burst(card); };
  card.addEventListener("click", love);
  card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); love(); } });
});

function burst(source) {
  const rect = source.getBoundingClientRect();
  for (let i = 0; i < 5; i += 1) {
    const heart = document.createElement("span");
    heart.className = "heart-particle";
    heart.textContent = "♡";
    heart.style.left = `${rect.left + rect.width / 2}px`;
    heart.style.top = `${rect.top + rect.height / 2}px`;
    heart.style.setProperty("--x", `${(Math.random() - .5) * 130}px`);
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 1100);
  }
}

const pages = [...document.querySelectorAll("main .page")];
const navLinks = [...document.querySelectorAll("nav a[href^='#']"), document.querySelector('.brand')];
const previousPage = $("#previous-page");
const nextPage = $("#next-page");
const pageStatus = $("#page-status");
let currentPage = 0;

function showPage(index, updateHash = true) {
  currentPage = Math.max(0, Math.min(index, pages.length - 1));
  pages.forEach((page, pageIndex) => page.classList.toggle("is-active", pageIndex === currentPage));
  const activeId = pages[currentPage].id;
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`));
  pageStatus.textContent = `${String(currentPage + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;
  previousPage.disabled = currentPage === 0;
  nextPage.disabled = currentPage === pages.length - 1;
  if (updateHash) history.replaceState(null, "", `#${activeId}`);
}

function pageFromHash() {
  const hash = window.location.hash.slice(1);
  const index = pages.findIndex(page => page.id === hash);
  return index >= 0 ? index : 0;
}

navLinks.forEach(link => link.addEventListener("click", event => {
  const href = link.getAttribute("href");
  if (!href) return;
  const index = pages.findIndex(page => page.id === href.slice(1));
  if (index < 0) return;
  event.preventDefault();
  showPage(index);
}));
previousPage.addEventListener("click", () => showPage(currentPage - 1));
nextPage.addEventListener("click", () => showPage(currentPage + 1));
document.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key === "ArrowUp") showPage(currentPage - 1);
  if (event.key === "ArrowRight" || event.key === "ArrowDown") showPage(currentPage + 1);
});
window.addEventListener("hashchange", () => showPage(pageFromHash(), false));
showPage(pageFromHash(), false);
