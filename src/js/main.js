import { dom, state, initDom } from "./game/state.js";
import { createBoard} from "./game/board.js";
import { control, gamepad } from "./game/controls.js";
import { play} from "./player/audio-player.js";
import { tracks } from "./player/playlist.js";

  initDom()
document.addEventListener("DOMContentLoaded", () => {
    createBoard()
    gamepad()
    dom.start.addEventListener("click", () => {
    state.gameOver = false;
    state.squares = [];
    dom.gridDisplay.innerHTML = "";
    createBoard();
  });
  document.addEventListener("keydown", control);
  play()
});
