const board = document.querySelector(".board");

const blockHeight = 35;
const blockWidth = 35;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

let direction = null;
let intervalId;

const blocks = {};
const snake = [{ x: 1, y: 3 }];

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols)
};

// Create board grid
for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);

    blocks[`${row}-${col}`] = block;
  }
}

// Start button logic
let btnstart = document.querySelector(".startbtn");
let model = document.querySelector(".model");

btnstart.addEventListener("click", () => {
  model.style.display = "none";
  direction = "ArrowDown";

  intervalId = setInterval(render, 200);
});

// Render function (main game loop)
function render() {
  let head = null;

  if (direction === "ArrowLeft" || direction === "a" || direction === "A") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "ArrowRight" || direction === "d" || direction === "D") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "ArrowDown" || direction === "s" || direction === "S") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "ArrowUp" || direction === "w" || direction === "W") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }

  // GAME OVER: wall hit
  if (
    head.x < 0 ||
    head.x >= rows ||
    head.y < 0 ||
    head.y >= cols
  ) {
    clearInterval(intervalId);
    document.querySelector(".model1").style.display = "flex";
    return;
  }

  // Remove old snake
  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });

if (head.x === food.x && head.y === food.y) {

  // REMOVE old food from board
  blocks[`${food.x}-${food.y}`].classList.remove("food");

  // Generate new food position
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols)
  };

  // Grow snake
  snake.unshift(head);

  //  Update score
  let score = snake.length * 10;
  document.querySelector("#score").textContent = score;
}
 else {
    snake.unshift(head);
    snake.pop();
  }

  // Add food
  blocks[`${food.x}-${food.y}`].classList.add("food");

  // Draw snake
  snake.forEach(segment => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

// Keyboard control
window.addEventListener("keydown", function (e) {
  direction = e.key;
});
