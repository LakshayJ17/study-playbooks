import java.util.*;

public class Main {
    // Another way: rotate ring by ring; in each ring, four cells (top, right, bottom, left) trade places in one cycle.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                       // n = how many rows (and columns)
        int[][] grid = new int[n][n];
        for (int row = 0; row < n; row++) {
            for (int col = 0; col < n; col++) {
                grid[row][col] = sc.nextInt();
            }
        }

        for (int ring = 0; ring < n / 2; ring++) {             // ring 0 is the outer edge, ring 1 is one step in, ...
            for (int col = ring; col < n - 1 - ring; col++) {  // each cell of the ring's top side, except its last corner
                int saved = grid[ring][col];                                   // save the top cell
                grid[ring][col] = grid[n - 1 - col][ring];                     // left   -> top
                grid[n - 1 - col][ring] = grid[n - 1 - ring][n - 1 - col];     // bottom -> left
                grid[n - 1 - ring][n - 1 - col] = grid[col][n - 1 - ring];     // right  -> bottom
                grid[col][n - 1 - ring] = saved;                               // saved top -> right
            }
        }

        StringBuilder output = new StringBuilder();
        for (int[] line : grid) {
            for (int col = 0; col < n; col++) {
                if (col > 0) output.append(' ');
                output.append(line[col]);
            }
            output.append('\n');
        }
        System.out.print(output);
    }
}
