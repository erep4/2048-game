export const state = {
  squares: [],
  score: 0,
  gameOver: false,
};
export const dom = {
  grid: null,
  score: null,
  result: null,
  start: null,
};

export function initDom() {
  dom.start = document.getElementById("start-game");
  dom.gridDisplay = document.querySelector(".grid");
  dom.scoreDisplay = document.getElementById("score");
  dom.result = document.getElementById("result");
}
