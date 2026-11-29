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
        int R = nextInt(), C = nextInt();
        int[][] grid = new int[R][C];
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++) grid[r][c] = nextInt();

        // dp[r][c] = number of paths from the start (0, 0) to cell (r, c), modulo MOD
        long[][] dp = new long[R][C];       // long, so up + left can never overflow
        for (int r = 0; r < R; r++) {       // top row first, so the row above is always ready
            for (int c = 0; c < C; c++) {   // left to right, so the cell on the left is ready
                if (grid[r][c] == 1) {
                    dp[r][c] = 0;           // blocked: no path can stand here
                } else if (r == 0 && c == 0) {
                    dp[r][c] = 1;           // the start: exactly one way to be here
                } else {
                    long up = r > 0 ? dp[r - 1][c] : 0;     // paths that arrive from above
                    long left = c > 0 ? dp[r][c - 1] : 0;   // paths that arrive from the left
                    dp[r][c] = (up + left) % MOD;
                }
            }
        }
        System.out.println(dp[R - 1][C - 1]);
    }
}
