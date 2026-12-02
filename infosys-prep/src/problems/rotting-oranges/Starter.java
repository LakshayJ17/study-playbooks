/*
 * Rotting Oranges
 *
 * Input:
 *   line 1: rows cols
 *   next rows lines: cols numbers each
 *     0 = empty, 1 = fresh, 2 = rotten
 * Output:
 *   the fewest minutes until no orange is
 *   fresh, or -1 if some orange never rots
 *   (0 if nothing is fresh at the start)
 *
 * Limits: 1 <= rows, cols <= 500
 *
 * Sample input:
 *   3 5
 *   2 1 1 0 1
 *   1 0 1 1 1
 *   0 1 1 1 2
 * Sample output:
 *   3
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
