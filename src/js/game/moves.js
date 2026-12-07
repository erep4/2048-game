import { state, dom, initDom } from "./state.js";
initDom()

export function combineRow() {
  for (let i = 0; i < 24; i++) {
    if (state.squares[i].innerHTML === state.squares[i + 1].innerHTML) {
      let combinedTotal = +state.squares[i].innerHTML + +state.squares[i + 1].innerHTML;
      state.squares[i].innerHTML = combinedTotal;
      state.squares[i + 1].innerHTML = 0;
      state.score += combinedTotal;
      dom.scoreDisplay.innerHTML = state.score;
    }
  }
}

export function combineColumn() {
  for (let i = 0; i < 20; i++) {
    if (state.squares[i].innerHTML === state.squares[i + 5].innerHTML) {
      let combinedTotal = +state.squares[i].innerHTML + +state.squares[i + 5].innerHTML;
      state.squares[i].innerHTML = combinedTotal;
      state.squares[i + 5].innerHTML = 0;
      state.score += combinedTotal;
      dom.scoreDisplay.innerHTML = state.score;
    }
  }
}

export function moveRight() {
  for (let i = 0; i < 25; i++) {
    if (i % 5 === 0) {
      let totalOne = +state.squares[i].innerHTML;
      let totalTwo = +state.squares[i + 1].innerHTML;
      let totalThree = +state.squares[i + 2].innerHTML;
      let totalFour = +state.squares[i + 3].innerHTML;
      let totalFive = +state.squares[i + 4].innerHTML;
      let row = [totalOne, totalTwo, totalThree, totalFour, totalFive];

      let filteredRow = row.filter((num) => num);
      let missing = 5 - filteredRow.length;
      let zeros = Array(missing).fill(0);
      let newRow = zeros.concat(filteredRow);

      state.squares[i].innerHTML = newRow[0];
      state.squares[i + 1].innerHTML = newRow[1];
      state.squares[i + 2].innerHTML = newRow[2];
      state.squares[i + 3].innerHTML = newRow[3];
      state.squares[i + 4].innerHTML = newRow[4];
    }
  }
}

export function moveLeft() {
  for (let i = 0; i < 25; i++) {
    if (i % 5 === 0) {
      let totalOne = +state.squares[i].innerHTML;
      let totalTwo = +state.squares[i + 1].innerHTML;
      let totalThree = +state.squares[i + 2].innerHTML;
      let totalFour = +state.squares[i + 3].innerHTML;
      let totalFive = +state.squares[i + 4].innerHTML;
      let row = [totalOne, totalTwo, totalThree, totalFour, totalFive];

      let filteredRow = row.filter((num) => num);
      let missing = 5 - filteredRow.length;
      let zeros = Array(missing).fill(0);
      let newRow = filteredRow.concat(zeros);

      state.squares[i].innerHTML = newRow[0];
      state.squares[i + 1].innerHTML = newRow[1];
      state.squares[i + 2].innerHTML = newRow[2];
      state.squares[i + 3].innerHTML = newRow[3];
      state.squares[i + 4].innerHTML = newRow[4];
    }
  }
}

export function moveUp() {
  for (let i = 0; i < 5; i++) {
    let totalOne = +state.squares[i].innerHTML;
    let totalTwo = +state.squares[i + 5].innerHTML;
    let totalThree = +state.squares[i + 10].innerHTML;
    let totalFour = +state.squares[i + 15].innerHTML;
    let totalFive = +state.squares[i + 20].innerHTML;
    let column = [totalOne, totalTwo, totalThree, totalFour, totalFive];

    let filteredColumn = column.filter((num) => num);
    let missing = 5 - filteredColumn.length;
    let zeros = Array(missing).fill(0);
    let newColumn = filteredColumn.concat(zeros);

    state.squares[i].innerHTML = newColumn[0];
    state.squares[i + 5].innerHTML = newColumn[1];
    state.squares[i + 10].innerHTML = newColumn[2];
    state.squares[i + 15].innerHTML = newColumn[3];
    state.squares[i + 20].innerHTML = newColumn[4];
  }
}

export function moveDown() {
  for (let i = 0; i < 5; i++) {
    let totalOne = +state.squares[i].innerHTML;
    let totalTwo = +state.squares[i + 5].innerHTML;
    let totalThree = +state.squares[i + 10].innerHTML;
    let totalFour = +state.squares[i + 15].innerHTML;
    let totalFive = +state.squares[i + 20].innerHTML;
    let column = [totalOne, totalTwo, totalThree, totalFour, totalFive];

    let filteredColumn = column.filter((num) => num);
    let missing = 5 - filteredColumn.length;
    let zeros = Array(missing).fill(0);
    let newColumn = zeros.concat(filteredColumn);

    state.squares[i].innerHTML = newColumn[0];
    state.squares[i + 5].innerHTML = newColumn[1];
    state.squares[i + 10].innerHTML = newColumn[2];
    state.squares[i + 15].innerHTML = newColumn[3];
    state.squares[i + 20].innerHTML = newColumn[4];
  }
}
