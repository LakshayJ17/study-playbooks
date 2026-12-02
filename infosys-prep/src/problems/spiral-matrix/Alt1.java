import java.util.*;

public class Main {
    // Another way: walk like a robot; go straight, and turn right when the next cell is outside or already printed.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt(), cols = sc.nextInt();     // the size of the grid
        int[][] grid = new int[rows][cols];
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++) grid[i][j] = sc.nextInt();

        // the four directions in turning order: right, down, left, up
        int[] rowStep = {0, 1, 0, -1};     // how the row changes for one step in each direction
        int[] colStep = {1, 0, -1, 0};     // how the column changes
        boolean[][] printed = new boolean[rows][cols];
        int row = 0, col = 0, direction = 0;   // start at the top-left cell, facing right (direction 0)
        StringBuilder order = new StringBuilder();
        for (int step = 0; step < rows * cols; step++) {   // every cell is printed exactly once
            order.append(grid[row][col]).append(' ');
            printed[row][col] = true;
            int nextRow = row + rowStep[direction], nextCol = col + colStep[direction];   // the cell straight ahead
            if (nextRow < 0 || nextRow >= rows || nextCol < 0 || nextCol >= cols || printed[nextRow][nextCol]) {
                direction = (direction + 1) % 4;           // a wall or a printed cell: turn right
                nextRow = row + rowStep[direction];
                nextCol = col + colStep[direction];
            }
            row = nextRow;
            col = nextCol;
        }

        System.out.println(order.toString().trim());
    }
}
