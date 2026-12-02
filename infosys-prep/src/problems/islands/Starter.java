/*
 * Number of Islands
 *
 * Input:
 *   line 1: R C   (rows, columns)
 *   next R lines: C characters, 1 (land)
 *           or 0 (water), no spaces
 * Output:
 *   the number of islands (land cells
 *   joined up, down, left or right;
 *   diagonals do not count)
 *
 * Limits: plan for grids up to
 *         1000 x 1000
 *
 * Sample input:
 *   4 5
 *   11110
 *   11010
 *   11000
 *   00000
 * Sample output:
 *   1
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // grid[r][c] is '1' (land) or '0' (water).
    static int solve(int R, int C, char[][] grid) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt();
        int C = sc.nextInt();
        char[][] grid = new char[R][];
        for (int r = 0; r < R; r++) {
            grid[r] = sc.next().toCharArray();
        }

        System.out.println(solve(R, C, grid));
    }
}
