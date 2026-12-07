import { state, dom, initDom } from "./state.js";
import {
  moveDown,
  moveLeft,
  moveRight,
  moveUp,
  combineColumn,
  combineRow,
} from "./moves.js";
import { randomNum } from "./board.js";
import { checkForWin, lose } from "./game-state.js";


export function control(e) {
  if (state.gameOver) return;
  if (e.key === "ArrowLeft") {
    keyLeft();
  } else if (e.key === "ArrowRight") {
    keyRight();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    keyUp();
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    keyDown();
  }
}

export function keyLeft() {
  moveLeft();
  combineRow();
  moveLeft();
  randomNum();
  checkForWin();
  lose();
}

export function keyRight() {
  moveRight();
  combineRow();
  moveRight();
  randomNum();
  checkForWin();
  lose();
}
export function keyUp() {
  moveUp();
  combineColumn();
  moveUp();
  randomNum();
  checkForWin();
  lose();
}

export function keyDown() {
  moveDown();
  combineColumn();
  moveDown();
  randomNum();
  checkForWin();
  lose();
}

// gamepad
export function gamepad() {
  let gamepad = null;
  let prevButtons = []; // состояние кнопок в прошлом кадре
  let prevStickDir = 0; // 0 = нейтраль, -1/1 = горизонт, -2/2 = вертикаль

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
    if (pressed && !prevButtons[index] && !state.gameOver) {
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
      if (x < -STICK_DEADZONE)
        dir = -1; // влево
      else if (x > STICK_DEADZONE) dir = 1; // вправо
    } else {
      if (y < -STICK_DEADZONE)
        dir = -2; // вверх
      else if (y > STICK_DEADZONE) dir = 2; // вниз
    }

    // Действие только при смене направления (нейтраль → направление)
    if (dir !== 0 && dir !== prevStickDir && !state.gameOver) {
      if (dir === -1) keyLeft();
      if (dir === 1) keyRight();
      if (dir === -2) keyUp();
      if (dir === 2) keyDown();
    }
    prevStickDir = dir;
  }
}
