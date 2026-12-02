/*
 * Rotate a Matrix by 90 Degrees
 *
 * Input:
 *   line 1: n   (n = how many rows and columns)
 *   next n lines: n numbers each (a row)
 * Output:
 *   the grid turned 90 degrees clockwise:
 *   n lines, numbers separated by spaces
 *   (extra: try it in place, no second grid)
 *
 * Limits: 1 <= n <= 500,
 *         -10^9 <= each number <= 10^9
 *
 * Sample input:
 *   3
 *   1 2 3
 *   4 5 6
 *   7 8 9
 * Sample output:
 *   7 4 1
 *   8 5 2
 *   9 6 3
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the rotated grid.
    static int[][] solve(int n, int[][] grid) {
        // your code here

        return new int[0][0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] grid = new int[n][n];
        for (int row = 0; row < n; row++) {
            for (int col = 0; col < n; col++) {
                grid[row][col] = sc.nextInt();
            }
        }

        int[][] rotated = solve(n, grid);
        StringBuilder output = new StringBuilder();
        for (int[] line : rotated) {
            for (int col = 0; col < line.length; col++) {
                if (col > 0) output.append(' ');
                output.append(line[col]);
            }
            output.append('\n');
        }
        System.out.print(output);
    }
}
