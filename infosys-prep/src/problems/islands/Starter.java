/*
 * Number of Islands
 *
 * Input:
 *   line 1: rows cols
 *   then one line per row: cols
 *           characters, 1 (land) or 0 (water)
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
    // grid[row][col] is '1' (land) or '0' (water).
    static int solve(int rows, int cols, char[][] grid) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int rows = sc.nextInt();
        int cols = sc.nextInt();
        char[][] grid = new char[rows][];
        for (int row = 0; row < rows; row++) {
            grid[row] = sc.next().toCharArray();
        }

        System.out.println(solve(rows, cols, grid));
    }
}
