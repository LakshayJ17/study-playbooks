/*
 * Grid Paths with Blocked Cells
 *
 * Input:
 *   line 1: rows cols   (the size of the grid)
 *   next rows lines: cols numbers each
 *     0 = open, 1 = blocked
 * Output:
 *   the number of paths from the top-left
 *   cell to the bottom-right cell, each step
 *   one right or one down, modulo 10^9 + 7
 *   (0 if the start or end is blocked)
 *
 * Limits: 1 <= rows, cols <= 500
 *
 * Sample input:
 *   3 4
 *   0 0 0 0
 *   0 1 0 0
 *   0 0 0 0
 * Sample output:
 *   4
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the count % 1_000_000_007. It is a
    // long, so the work never passes the int limit.
    static long solve(int rows, int cols, int[][] grid) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        int cols = sc.nextInt();
        int[][] grid = new int[rows][cols];
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                grid[i][j] = sc.nextInt();
            }
        }

        System.out.println(solve(rows, cols, grid));
    }
}
