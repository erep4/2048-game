  import { state, dom, initDom } from "./state.js";
 initDom()
  export function createBoard() {
    for (let i = 0; i < 25; i++) {
      const square = document.createElement("div");
      square.className = "cell";
      square.innerHTML = 0;
      dom.gridDisplay.appendChild(square);
      state.squares.push(square);
    }
    randomNum();
    randomNum();
  }

  export  function randomNum() {
    const randomNumber = Math.floor(Math.random() * state.squares.length);
    if (state.squares.filter(s => s.innerHTML == 0).length === 0) return
    if (state.squares[randomNumber].innerHTML == 0) {
      state.squares[randomNumber].innerHTML = 2;
    } else {
      randomNum()
    }
    changeColor();
  }

   export function changeColor() {
    for (let i = 0; i < state.squares.length; i++) {
       switch (state.squares[i].innerHTML) {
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
      state.squares[i].dataset.value = state.squares[i].innerHTML;
      break;
    default:
      delete state.squares[i].dataset.value;
  }
    }
  }