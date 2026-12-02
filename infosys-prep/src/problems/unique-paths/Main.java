import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1_000_000_007L;
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static int nextInt() throws IOException {
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // move on to the next line
        return Integer.parseInt(st.nextToken());
    }

    public static void main(String[] args) throws IOException {
        int rows = nextInt(), cols = nextInt();         // the size of the grid
        int[][] grid = new int[rows][cols];             // 1 = blocked, 0 = open
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++) grid[i][j] = nextInt();

        // paths[i][j] = number of paths from the start (0, 0) to cell (i, j), modulo MOD
        long[][] paths = new long[rows][cols];  // long, so up + left can never overflow
        for (int i = 0; i < rows; i++) {        // top row first, so the row above is always ready
            for (int j = 0; j < cols; j++) {    // left to right, so the cell on the left is ready
                if (grid[i][j] == 1) {
                    paths[i][j] = 0;            // blocked: no path can stand here
                } else if (i == 0 && j == 0) {
                    paths[i][j] = 1;            // the start: exactly one way to be here
                } else {
                    long up = i > 0 ? paths[i - 1][j] : 0;     // paths that arrive from above
                    long left = j > 0 ? paths[i][j - 1] : 0;   // paths that arrive from the left
                    paths[i][j] = (up + left) % MOD;
                }
            }
        }
        System.out.println(paths[rows - 1][cols - 1]);
    }
}
