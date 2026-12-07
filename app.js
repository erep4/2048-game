document.addEventListener("DOMContentLoaded", () => {
  let gridDisplay = document.querySelector(".grid");
  const scoreDisplay = document.getElementById("score");
  const result = document.getElementById("result");
  const start = document.getElementById("start-game")
  let squares = [];
  let score = 0;
  let gameOver = false

  function createBoard() {
    for (let i = 0; i < 25; i++) {
      const square = document.createElement("div");
      square.className = "cell";
      square.innerHTML = 0;
      gridDisplay.appendChild(square);
      squares.push(square);
    }
    randomNum();
    randomNum();
  }
  
  start.addEventListener('click', ()=>{
    gameOver = false
    squares = []
    gridDisplay.innerHTML = ""
    createBoard()
  })

  createBoard();

  function randomNum() {
    const randomNumber = Math.floor(Math.random() * squares.length);
    if (squares.filter(s => s.innerHTML == 0).length === 0) return
    if (squares[randomNumber].innerHTML == 0) {
      squares[randomNumber].innerHTML = 2;
    } else {
      randomNum()
    }
    changeColor();
  }

  function moveRight() {
    for (let i = 0; i < 25; i++) {
      if (i % 5 === 0) {
        let totalOne = +squares[i].innerHTML;
        let totalTwo = +squares[i + 1].innerHTML;
        let totalThree = +squares[i + 2].innerHTML;
        let totalFour = +squares[i + 3].innerHTML;
        let totalFive = +squares[i + 4].innerHTML;
        let row = [
          totalOne,
          totalTwo,
          totalThree,
          totalFour,
          totalFive,
        ];

        let filteredRow = row.filter((num) => num);
        let missing = 5 - filteredRow.length;
        let zeros = Array(missing).fill(0);
        let newRow = zeros.concat(filteredRow);

        squares[i].innerHTML = newRow[0];
        squares[i + 1].innerHTML = newRow[1];
        squares[i + 2].innerHTML = newRow[2];
        squares[i + 3].innerHTML = newRow[3];
        squares[i + 4].innerHTML = newRow[4];
      }
    }
  }

  function moveLeft() {
    for (let i = 0; i < 25; i++) {
      if (i % 5 === 0) {
        let totalOne = +squares[i].innerHTML;
        let totalTwo = +squares[i + 1].innerHTML;
        let totalThree = +squares[i + 2].innerHTML;
        let totalFour = +squares[i + 3].innerHTML;
        let totalFive = +squares[i + 4].innerHTML;
        let row = [
          totalOne,
          totalTwo,
          totalThree,
          totalFour,
          totalFive,
        ];

        let filteredRow = row.filter((num) => num);
        let missing = 5 - filteredRow.length;
        let zeros = Array(missing).fill(0);
        let newRow = filteredRow.concat(zeros);

        squares[i].innerHTML = newRow[0];
        squares[i + 1].innerHTML = newRow[1];
        squares[i + 2].innerHTML = newRow[2];
        squares[i + 3].innerHTML = newRow[3];
        squares[i + 4].innerHTML = newRow[4];
      }
    }
  }

  function moveUp() {
    for (let i = 0; i < 5; i++) {
      let totalOne = +squares[i].innerHTML;
      let totalTwo = +squares[i + 5].innerHTML;
      let totalThree = +squares[i + 10].innerHTML;
      let totalFour = +squares[i + 15].innerHTML;
      let totalFive = +squares[i + 20].innerHTML;
      let column = [
        totalOne,
        totalTwo,
        totalThree,
        totalFour,
        totalFive,
      ];

      let filteredColumn = column.filter((num) => num);
      let missing = 5 - filteredColumn.length;
      let zeros = Array(missing).fill(0);
      let newColumn = filteredColumn.concat(zeros);

      squares[i].innerHTML = newColumn[0];
      squares[i + 5].innerHTML = newColumn[1];
      squares[i + 10].innerHTML = newColumn[2];
      squares[i + 15].innerHTML = newColumn[3];
      squares[i + 20].innerHTML = newColumn[4];
    }
  }

  function moveDown() {
    for (let i = 0; i < 5; i++) {
      let totalOne = +squares[i].innerHTML;
      let totalTwo = +squares[i + 5].innerHTML;
      let totalThree = +squares[i + 10].innerHTML;
      let totalFour = +squares[i + 15].innerHTML;
      let totalFive = +squares[i + 20].innerHTML;
      let column = [
        totalOne,
        totalTwo,
        totalThree,
        totalFour,
        totalFive,
      ];

      let filteredColumn = column.filter((num) => num);
      let missing = 5 - filteredColumn.length;
      let zeros = Array(missing).fill(0);
      let newColumn = zeros.concat(filteredColumn);

      squares[i].innerHTML = newColumn[0];
      squares[i + 5].innerHTML = newColumn[1];
      squares[i + 10].innerHTML = newColumn[2];
      squares[i + 15].innerHTML = newColumn[3];
      squares[i + 20].innerHTML = newColumn[4];
    }
  }

  function control(e) {
    if (gameOver) return
    if (e.key === "ArrowLeft") {
      keyLeft();
    } else if (e.key === "ArrowRight") {
      keyRight();
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      keyUp();
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      keyDown();
    }
  }

  function combineRow() {
    for (let i = 0; i < 24; i++) {
      if (squares[i].innerHTML === squares[i + 1].innerHTML) {
        let combinedTotal =
          +squares[i].innerHTML + +squares[i + 1].innerHTML;
        squares[i].innerHTML = combinedTotal;
        squares[i + 1].innerHTML = 0;
        score += combinedTotal;
        scoreDisplay.innerHTML = score;
      }
    }
  }

  function combineColumn() {
    for (let i = 0; i < 20; i++) {
      if (squares[i].innerHTML === squares[i + 5].innerHTML) {
        let combinedTotal =
          +squares[i].innerHTML + +squares[i + 5].innerHTML;
        squares[i].innerHTML = combinedTotal;
        squares[i + 5].innerHTML = 0;
        score += combinedTotal;
        scoreDisplay.innerHTML = score;
      }
    }
  }

  document.addEventListener("keydown", control);

  function keyLeft() {
    moveLeft();
    combineRow();
    moveLeft();
    randomNum();
    checkForWin()
    lose()
  }

  function keyRight() {
    moveRight();
    combineRow();
    moveRight();
    randomNum();
    checkForWin()
    lose()
  }

  function keyUp() {
    moveUp();
    combineColumn();
    moveUp();
    randomNum();
    checkForWin()
    lose()
  }

  function keyDown() {
    moveDown();
    combineColumn();
    moveDown();
    randomNum();
    checkForWin()
    lose()
  }



  function checkForWin() {
    for (let i = 0; i < squares.length; i++) {
      if (squares[i].innerHTML == 2048) {
        result.innerHTML = `You Win! Your score: ${score}`;
        gameOver = true
        document.removeEventListener("keydown", control);
        return
      }
    }
  }

  function lose() {
    for (let i = 0; i < squares.length; i++) {
      if (squares[i].innerHTML == 0) return
    }
    for (let i = 0; i < 25; i++){
      if (i % 5 !==4){
        if (squares[i].innerHTML === squares[i+1].innerHTML) return
      }
    }
    for (let i = 0; i < 20; i++){
      if (squares[i].innerHTML === squares[i+5].innerHTML) return
    }
        result.innerHTML = `You Lose! Your score: ${score}`;
        gameOver = true
        document.removeEventListener("keydown", control);
  }

  function changeColor() {
    for (let i = 0; i < squares.length; i++) {
       switch (squares[i].innerHTML) {
    case "0":
    case "2":
    case "4":
    case "8":
    case "16":
    case "32":
    case "64":
    case "128":
    case "256":
    case "512":
    case "1024":
    case "2048":
      squares[i].dataset.value = squares[i].innerHTML;
      break;
    default:
      delete squares[i].dataset.value;
  }
    }
  }

let gamepad = null;
let prevButtons = [];      // состояние кнопок в прошлом кадре
let prevStickDir = 0;      // 0 = нейтраль, -1/1 = горизонт, -2/2 = вертикаль

const STICK_DEADZONE = 0.5; // мёртвая зона стика

window.addEventListener("gamepadconnected", (e) => {
  gamepad = e.gamepad;
  prevButtons = new Array(gamepad.buttons.length).fill(false);
  prevStickDir = 0;
  console.log(`🎮 Геймпад подключён: ${gamepad.id}`);
  requestAnimationFrame(pollGamepad);
});

window.addEventListener("gamepaddisconnected", (e) => {
  if (gamepad && e.gamepad.index === gamepad.index) {
    gamepad = null;
    console.log("🎮 Геймпад отключён");
  }
});

function pollGamepad() {
  if (gamepad) {
    const gp = navigator.getGamepads()[gamepad.index];
    if (gp) {
      // --- D-Pad (крестовина), индексы XInput ---
      // 12 = вверх, 13 = вниз, 14 = влево, 15 = вправо
      checkButton(gp, 14, keyLeft);
      checkButton(gp, 15, keyRight);
      checkButton(gp, 12, keyUp);
      checkButton(gp, 13, keyDown);

      // --- Левый стик ---
      checkStick(gp);
    }
  }
  requestAnimationFrame(pollGamepad);
}

// Реагирует ТОЛЬКО на переход "не нажата → нажата"
function checkButton(gp, index, action) {
  const pressed = gp.buttons[index] && gp.buttons[index].pressed;
  if (pressed && !prevButtons[index] && !gameOver) {
    action();
  }
  prevButtons[index] = !!pressed;
}

// Стик: срабатывает при смене направления, а не каждый кадр
function checkStick(gp) {
  const x = gp.axes[0] || 0;
  const y = gp.axes[1] || 0;

  // Определяем доминирующее направление
  let dir = 0;
  if (Math.abs(x) > Math.abs(y)) {
    if (x < -STICK_DEADZONE) dir = -1;      // влево
    else if (x > STICK_DEADZONE) dir = 1;   // вправо
  } else {
    if (y < -STICK_DEADZONE) dir = -2;      // вверх
    else if (y > STICK_DEADZONE) dir = 2;   // вниз
  }

  // Действие только при смене направления (нейтраль → направление)
  if (dir !== 0 && dir !== prevStickDir && !gameOver) {
    if (dir === -1) keyLeft();
    if (dir === 1)  keyRight();
    if (dir === -2) keyUp();
    if (dir === 2)  keyDown();
  }
  prevStickDir = dir;
}

// player

const tracks = [
  { title: "Track 1", src: "./music/audioera-acoustic-guitar-happy-637709.mp3" },
  { title: "Track 2", src: "./music/audioera-synth-pop-637720.mp3" },
  { title: "Track 3", src: "./music/hitslab-bossa-nova-jazz-637865.mp3" },
  { title: "Track 4", src: "./music/mickeyscat-run-phonk-energy-no-copyright-637997.mp3" },
  { title: "Track 5", src: "./music/miromaxmusic-classical-symphony-no-copyright-637830.mp3" },
  { title: "Track 6", src: "./music/miromaxmusic-future-bass-no-copyright-637821.mp3" },
];

const audio = document.getElementById("audio");
const seek = document.getElementById("seek")
const volume = document.getElementById("volume")
const currentTimeEl = document.getElementById("current-time");
const durationEl  = document.getElementById("duration");
const playBtn     = document.getElementById("play-pause");
const prevBtn     = document.getElementById("prev");
const nextBtn     = document.getElementById("next");
const playlist = document.getElementById("playlist");
let current = 0;
let isSeeking = false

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
  })

   audio.volume = parseFloat(volume.value);   // инициализация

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

  // ===== Хелпер =====
  function formatTime(sec) {
    if (!isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  // ===== Старт =====
  loadTrack(0);
});
