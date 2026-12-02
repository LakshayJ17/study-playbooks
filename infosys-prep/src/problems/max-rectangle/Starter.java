/*
 * Largest Rectangle of 1s
 *
 * Input:
 *   line 1: rows cols   (the grid size)
 *   next rows lines: cols numbers, each 0 or 1
 *                 (the grid)
 * Output:
 *   the area (number of cells) of the
 *   largest rectangle made only of 1s;
 *   0 if there is no 1
 *
 * Limits: 1 <= rows, cols <= 500
 *
 * Sample input:
 *   4 5
 *   0 1 1 0 1
 *   1 1 1 1 0
 *   1 1 1 1 1
 *   1 1 1 0 1
 * Sample output:
 *   9
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int rows, int cols, int[][] grid) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        int cols = sc.nextInt();
        int[][] grid = new int[rows][cols];
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                grid[row][col] = sc.nextInt();
            }
        }

        System.out.println(solve(rows, cols, grid));
    }
}
