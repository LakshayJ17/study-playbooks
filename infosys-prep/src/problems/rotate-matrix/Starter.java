/*
 * Rotate a Matrix by 90 Degrees
 *
 * Input:
 *   line 1: n   (an n x n grid)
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
    static int[][] solve(int n, int[][] mat) {
        // your code here

        return new int[0][0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                mat[i][j] = sc.nextInt();
            }
        }

        int[][] ans = solve(n, mat);
        StringBuilder out = new StringBuilder();
        for (int[] row : ans) {
            for (int j = 0; j < row.length; j++) {
                if (j > 0) out.append(' ');
                out.append(row[j]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
