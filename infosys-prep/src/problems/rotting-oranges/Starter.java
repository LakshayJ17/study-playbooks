/*
 * Rotting Oranges
 *
 * Input:
 *   line 1: R C   (rows, columns)
 *   next R lines: C numbers each
 *     0 = empty, 1 = fresh, 2 = rotten
 * Output:
 *   the fewest minutes until no orange is
 *   fresh, or -1 if some orange never rots
 *   (0 if nothing is fresh at the start)
 *
 * Limits: 1 <= R, C <= 500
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
    static int solve(int R, int C, int[][] grid) {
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
