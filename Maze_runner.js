const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");

const cellSize = 40;
let maze = [];
let player = null; // will be initialized after maze is loaded

// Load the maze JSON file
fetch('maze_data.json')
  .then(response => response.json())
  .then(data => {
    maze = data;

    // 🔍 Find entrance in the first row
    let entranceCol = maze[0].findIndex(cell => cell === 0);

    // 🔴 Initialize player at entrance
    player = {
      x: entranceCol,
      y: 0,
      color: "red",
      size: cellSize / 2
    };

    drawMaze(); // draw everything
  })
  .catch(error => {
    console.error("Failed to load maze:", error);
  });

// 🧱 Draw the maze and player
function drawMaze() {
  canvas.width = maze[0].length * cellSize;
  canvas.height = maze.length * cellSize;

  for (let row = 0; row < maze.length; row++) {
    for (let col = 0; col < maze[row].length; col++) {
      ctx.fillStyle = maze[row][col] === 1 ? "black" : "white";
      ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
    }
  }

  // 🔴 Draw player
  if (player) {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x * cellSize, player.y * cellSize, cellSize, cellSize);
  }
}

// 🕹️ Handle arrow key movement
document.addEventListener("keydown", function(event) {
  if (!player) return;

  let newX = player.x;
  let newY = player.y;

  switch (event.key) {
    case "ArrowUp":
      newY -= 1;
      break;
    case "ArrowDown":
      newY += 1;
      break;
    case "ArrowLeft":
      newX -= 1;
      break;
    case "ArrowRight":
      newX += 1;
      break;
    default:
      return; // ignore other keys
  }

  // ✅ Check bounds and walls
  if (
    newY >= 0 &&
    newY < maze.length &&
    newX >= 0 &&
    newX < maze[0].length &&
    maze[newY][newX] === 0 // must be a path
  ) {
    player.x = newX;
    player.y = newY;
    drawMaze();
  }
});
