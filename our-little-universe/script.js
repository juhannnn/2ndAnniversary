document.title = "Two stories, Infinite Memories";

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
