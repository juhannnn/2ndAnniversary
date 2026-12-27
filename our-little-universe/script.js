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

// Anniversary countdown: January 1, 2027 at midnight (local device time).
const anniversary = new Date(2027, 0, 1, 0, 0, 0);

function updateCountdown() {
  const now = new Date();
  const distance = anniversary.getTime() - now.getTime();
  const note = document.getElementById("countdown-note");

  if (distance <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    note.textContent = "Happy second anniversary! Here's to our forever. ♡";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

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

document.getElementById("share-button").addEventListener("click", async () => {
  const shareData = {
    title: "Two stories, Infinite Memories",
    text: "A little anniversary page made with love.",
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      const button = document.getElementById("share-button");
      button.textContent = "Link copied!";
      setTimeout(() => button.textContent = "Share", 2200);
    }
  } catch (error) {
    if (error.name !== "AbortError") console.error("Unable to share link", error);
  }
});

const modal = $("#memory-modal");
const modalTitle = $("#memory-modal-title");
const closeModal = () => { modal.hidden = true; document.body.style.overflow = ""; };
document.querySelectorAll(".interactive-card").forEach(card => {
  const open = () => { modalTitle.textContent = card.dataset.memory; modal.hidden = false; document.body.style.overflow = "hidden"; $("#modal-close").focus(); };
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

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll("nav a[href^='#']")];
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
}), { rootMargin: "-35% 0px -55%" });
sections.forEach(section => observer.observe(section));
