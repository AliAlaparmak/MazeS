import random
import matplotlib.pyplot as plt
import numpy as np
import time
import json

fig, ax = plt.subplots()

plt.ion()  # Enable interactive mode for live updates
plt.show()


def generate_maze(size=0):
    while size == 0 or size % 2 == 0:
        size = int(input("Enter the size of the maze (odd number): "))

    maze = [['#'] * size for _ in range(size)]
    visited = [[False] * size for _ in range(size)]

    def in_bounds(r, c):
        return 0 < r < size - 1 and 0 < c < size - 1
    
    def display_maze(maze):
        visual_maze = np.array([[0 if cell == '#' else 1 for cell in row] for row in maze])
        ax.clear()
        ax.imshow(visual_maze, cmap='gray', interpolation='none', extent=[0, size, size, 0])
        plt.axis('off')
        plt.pause(0.01)
            

    def dfs(r, c):
        visited[r][c] = True
        maze[r][c] = ' '
        display_maze(maze)

        directions = [(0, 2), (2, 0), (0, -2), (-2, 0)]
        random.shuffle(directions)

        for dr, dc in directions:
            nr, nc = r + dr, c + dc
            wall_r, wall_c = r + dr // 2, c + dc // 2
            if in_bounds(nr, nc) and not visited[nr][nc] and in_bounds(wall_r, wall_c):
                maze[r + dr // 2][c + dc // 2] = ' '
                dfs(nr, nc)

    maze[size//2][0], maze[size//2][1] = ' ', ' '  # Entrance
    maze[size//2][size-1], maze[size//2][size-2] = ' ', ' '  # Exit
    display_maze(maze)
    time.sleep(1)  # Initial display before starting DFS
    dfs(1, 1)  # Start at top-left-ish inside the border
    plt.ioff()
    num_maze = [[0 if cell == '#' else 1 for cell in row] for row in maze]
    with open('maze_data.json', 'w') as f:
        json.dump(num_maze, f)



generate_maze(0)


