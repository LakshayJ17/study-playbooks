import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static String next() throws IOException {   // the next word of the input, whatever line it is on
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        int n = Integer.parseInt(next());           // n = how many rows (and columns)
        int[][] grid = new int[n][n];
        for (int row = 0; row < n; row++) {
            for (int col = 0; col < n; col++) {
                grid[row][col] = Integer.parseInt(next());
            }
        }

        // step 1: transpose, so that row r becomes column r (swap across the main diagonal)
        for (int row = 0; row < n; row++) {
            for (int col = row + 1; col < n; col++) {   // only cells right of the diagonal, so each pair is swapped once
                int saved = grid[row][col];
                grid[row][col] = grid[col][row];
                grid[col][row] = saved;
            }
        }

        // step 2: reverse every row (swap the left half with the right half)
        for (int row = 0; row < n; row++) {
            for (int col = 0; col < n / 2; col++) {
                int saved = grid[row][col];
                grid[row][col] = grid[row][n - 1 - col];
                grid[row][n - 1 - col] = saved;
            }
        }

        StringBuilder output = new StringBuilder();   // build all lines, then print once (fast)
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
