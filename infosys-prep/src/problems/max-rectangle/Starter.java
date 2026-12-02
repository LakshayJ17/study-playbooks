/*
 * Largest Rectangle of 1s
 *
 * Input:
 *   line 1: R C   (rows, columns)
 *   next R lines: C numbers, each 0 or 1
 *                 (the grid)
 * Output:
 *   the area (number of cells) of the
 *   largest rectangle made only of 1s;
 *   0 if there is no 1
 *
 * Limits: 1 <= R, C <= 500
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
    static int solve(int R, int C, int[][] grid) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt();
        int C = sc.nextInt();
        int[][] grid = new int[R][C];
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                grid[r][c] = sc.nextInt();
            }
        }

        System.out.println(solve(R, C, grid));
    }
}
