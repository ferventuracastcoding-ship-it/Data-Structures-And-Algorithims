function exploreMaze(row, col, visited) {

    if (
        row < 0 ||
        col < 0 ||
        row >= maze.length ||
        col >= maze[0].length
    ) {
        return;
    }

    if (maze[row][col] === 1) {
        return;
    }

    if (visited[row][col]) {
        return;
    }

    visited[row][col] = true;

    exploreMaze(row - 1, col, visited);
    exploreMaze(row + 1, col, visited);
    exploreMaze(row, col - 1, visited);
    exploreMaze(row, col + 1, visited);
}
