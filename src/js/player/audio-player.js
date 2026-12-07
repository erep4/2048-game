import { tracks } from "./playlist.js";

export function play() {
  const audio = document.getElementById("audio");
  const seek = document.getElementById("seek");
  const volume = document.getElementById("volume");
  const currentTimeEl = document.getElementById("current-time");
  const durationEl = document.getElementById("duration");
  const playBtn = document.getElementById("play-pause");
  const prevBtn = document.getElementById("prev");
  const nextBtn = document.getElementById("next");
  const playlist = document.getElementById("playlist");

  let current = 0;
  let isSeeking = false;

  function renderPlaylist(){
        playlist.innerHTML = tracks
      .map(
        (track, i) => `
  <li class="playlist__item" data-index="${i}">
    <span class="playlist__num">${i + 1}</span>
    <div class="playlist__info">
      <span class="playlist__title">${track.title}</span>
    </div>
  </li>
`,
      )
      .join("");
  }

  function loadTrack(index) {
    current = (index + tracks.length) % tracks.length;
    audio.src = tracks[current].src;

    // Подсветка активного
    document.querySelectorAll(".playlist__item").forEach((el, i) => {
      el.classList.toggle("is-active", i === current);
    });

    // Сброс прогресса до загрузки метаданных
    seek.value = 0;
    currentTimeEl.textContent = "0:00";
    durationEl.textContent = "0:00";
  }

  function player() {
    playBtn.addEventListener("click", () => {
      if (audio.paused) {
        audio.play();
        playBtn.textContent = "⏸";
        playBtn.setAttribute("aria-label", "Pause");
      } else {
        audio.pause();
        playBtn.textContent = "▶";
        playBtn.setAttribute("aria-label", "Play");
      }
    });

    prevBtn.addEventListener("click", () => {
      loadTrack(current - 1);
      audio.play();
      playBtn.textContent = "⏸";
    });

    nextBtn.addEventListener("click", () => {
      loadTrack(current + 1);
      audio.play();
      playBtn.textContent = "⏸";
    });

    playlist.addEventListener("click", (e) => {
      const item = e.target.closest(".playlist__item");
      if (!item) return;
      loadTrack(Number(item.dataset.index));
      audio.play();
      playBtn.textContent = "⏸";
    });

    audio.volume = parseFloat(volume.value); // инициализация

    volume.addEventListener("input", (e) => {
      audio.volume = parseFloat(e.target.value);
    });
    audio.addEventListener("loadedmetadata", () => {
      seek.max = audio.duration || 0;
      durationEl.textContent = formatTime(audio.duration);
    });

    // ===== ПРОГРЕСС: движение ползунка =====
    audio.addEventListener("timeupdate", () => {
      if (isSeeking) return;
      seek.value = audio.currentTime;
      currentTimeEl.textContent = formatTime(audio.currentTime);
    });

    // ===== Перемотка =====
    seek.addEventListener("input", (e) => {
      isSeeking = true;
      const t = parseFloat(e.target.value);
      audio.currentTime = t;
      currentTimeEl.textContent = formatTime(t);
    });

    seek.addEventListener("change", () => {
      isSeeking = false;
    });

    // ===== Автопереход =====
    audio.addEventListener("ended", () => {
      loadTrack(current + 1);
      audio.play();
    });
  }

  // ===== Хелпер =====
  function formatTime(sec) {
    if (!isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60)
      .toString()
      .padStart(2, "0");
    return `${m}:${s}`;
  }

  // ===== Старт =====
  renderPlaylist()
  player()
  loadTrack(0);
}
