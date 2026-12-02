/*
 * Grid Paths with Blocked Cells
 *
 * Input:
 *   line 1: R C   (rows, columns)
 *   next R lines: C numbers each
 *     0 = open, 1 = blocked
 * Output:
 *   the number of paths from the top-left
 *   cell to the bottom-right cell, each step
 *   one right or one down, modulo 10^9 + 7
 *   (0 if the start or end is blocked)
 *
 * Limits: 1 <= R, C <= 500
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
    static long solve(int R, int C, int[][] grid) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt();
        int C = sc.nextInt();
        int[][] grid = new int[R][C];
        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                grid[i][j] = sc.nextInt();
            }
        }

        System.out.println(solve(R, C, grid));
    }
}
