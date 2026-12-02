/*
 * Spiral Order of a Matrix
 *
 * Input:
 *   line 1: r c   (rows, columns)
 *   next r lines: c numbers each (a row)
 * Output:
 *   all r x c numbers in spiral order
 *   (right, down, left, up, then inwards),
 *   on one line, separated by spaces
 *
 * Limits: 1 <= r, c <= 500
 *         (the grid need not be square)
 *
 * Sample input:
 *   3 4
 *   1 2 3 4
 *   5 6 7 8
 *   9 10 11 12
 * Sample output:
 *   1 2 3 4 8 12 11 10 9 5 6 7
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the numbers in spiral order.
    static int[] solve(int r, int c, int[][] mat) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        int c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++) {
            for (int j = 0; j < c; j++) {
                mat[i][j] = sc.nextInt();
            }
        }

        int[] ans = solve(r, c, mat);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < ans.length; i++) {
            if (i > 0) out.append(' ');
            out.append(ans[i]);
        }
        System.out.println(out);
    }
}
