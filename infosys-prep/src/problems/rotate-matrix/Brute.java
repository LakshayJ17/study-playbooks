// Brute force: fill a second grid, putting each number straight into its new place
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                       // n = how many rows (and columns)
        int[][] grid = new int[n][n];
        for (int row = 0; row < n; row++) {
            for (int col = 0; col < n; col++) {
                grid[row][col] = sc.nextInt();
            }
        }

        int[][] rotated = new int[n][n];            // the second n x n grid
        for (int row = 0; row < n; row++) {
            for (int col = 0; col < n; col++) {
                rotated[col][n - 1 - row] = grid[row][col];   // (row, col) moves to (col, n - 1 - row)
            }
        }

        StringBuilder output = new StringBuilder();
        for (int[] line : rotated) {
            for (int col = 0; col < n; col++) {
                if (col > 0) output.append(' ');
                output.append(line[col]);
            }
            output.append('\n');
        }
        System.out.print(output);
    }
}
