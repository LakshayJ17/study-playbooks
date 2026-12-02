// Brute force: simulate minute by minute, scanning the whole grid each minute
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        int cols = sc.nextInt();
        int[][] grid = new int[rows][cols];         // 0 = empty, 1 = fresh, 2 = rotten
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                grid[row][col] = sc.nextInt();
            }
        }

        int[][] steps = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};   // up, down, left, right

        int minutes = 0;
        while (true) {
            int fresh = 0;
            for (int[] line : grid)
                for (int cell : line) if (cell == 1) fresh++;
            if (fresh == 0) {
                System.out.println(minutes);      // nothing fresh is left
                return;
            }
            int[][] nextGrid = new int[rows][cols];   // a copy, so new rot waits for the next minute
            for (int row = 0; row < rows; row++) nextGrid[row] = grid[row].clone();
            boolean changed = false;
            for (int row = 0; row < rows; row++) {
                for (int col = 0; col < cols; col++) {
                    if (grid[row][col] != 1) continue;
                    for (int[] step : steps) {    // does this fresh orange touch a rotten one?
                        int nearRow = row + step[0], nearCol = col + step[1];
                        if (nearRow >= 0 && nearRow < rows && nearCol >= 0 && nearCol < cols && grid[nearRow][nearCol] == 2) {
                            nextGrid[row][col] = 2;
                            changed = true;
                            break;
                        }
                    }
                }
            }
            if (!changed) {
                System.out.println(-1);           // fresh oranges are left, but none can rot any more
                return;
            }
            grid = nextGrid;
            minutes++;
        }
    }
}
