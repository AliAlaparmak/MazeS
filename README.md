This project creates a random maze using a depth-first search (DFS) backtracking algorithm. The program builds the maze one cell at a time, always moving to a random unvisited neighbor and carving a path. If it reaches a dead end, it backtracks until it finds another direction to explore. This continues until the entire maze is generated.

The maze is visualized step-by-step using matplotlib, allowing you to watch the algorithm create the pathways in real time. After generation, the maze is also saved as a numeric grid (0 for walls and 1 for paths) in a JSON file.

To use it, run the script and enter an odd number for the maze size when prompted.
