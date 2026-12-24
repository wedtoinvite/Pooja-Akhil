const tracks = ["music/1.mp3", "music/2.mp3", "music/3.mp3"];

export function initMusic() {
  const audio = document.querySelector("#weddingMusic");
  const toggle = document.querySelector("#musicToggle");
  const label = toggle.querySelector("span");
  const selected = tracks[Math.floor(Math.random() * tracks.length)];
  audio.src = selected;
  let started = false;

  async function startMusic() {
    if (started) return;
    try {
      await audio.play();
      started = true;
      label.textContent = "Music on";
      toggle.classList.add("playing");
    } catch {
      label.textContent = "Tap for music";
    }
  }
  document.addEventListener("pointerdown", startMusic, { once: true });
  toggle.addEventListener("click", async () => {
    if (audio.paused) {
      try { await audio.play(); label.textContent = "Music on"; }
      catch { label.textContent = "Music unavailable"; }
    } else {
      audio.pause();
      label.textContent = "Music off";
    }
  });
}
