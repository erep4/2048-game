import { state, dom, initDom } from "./state.js";
import { control } from "./controls.js";
initDom()

export function checkForWin() {
  for (let i = 0; i < state.squares.length; i++) {
    if (state.squares[i].innerHTML == 2048) {
      dom.result.innerHTML = `You Win! Your score: ${state.score}`;
      state.gameOver = true;
      document.removeEventListener("keydown", control);
      return;
    }
  }
}

export function lose() {
  for (let i = 0; i < state.squares.length; i++) {
    if (state.squares[i].innerHTML == 0) return;
  }
  for (let i = 0; i < 25; i++) {
    if (i % 5 !== 4) {
      if (state.squares[i].innerHTML === state.squares[i + 1].innerHTML) return;
    }
  }
  for (let i = 0; i < 20; i++) {
    if (state.squares[i].innerHTML === state.squares[i + 5].innerHTML) return;
  }
  dom.result.innerHTML = `You Lose! Your score: ${state.score}`;
  state.gameOver = true;
  document.removeEventListener("keydown", control);
}
