/*
 * Spiral Order of a Matrix
 *
 * Input:
 *   line 1: rows cols   (the size of the grid)
 *   next rows lines: cols numbers each (one row)
 * Output:
 *   all rows x cols numbers in spiral order
 *   (right, down, left, up, then inwards),
 *   on one line, separated by spaces
 *
 * Limits: 1 <= rows, cols <= 500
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
    static int[] solve(int rows, int cols, int[][] grid) {
        // your code here

        return new int[0];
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

        int[] order = solve(rows, cols, grid);
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < order.length; i++) {
            if (i > 0) line.append(' ');
            line.append(order[i]);
        }
        System.out.println(line);
    }
}
