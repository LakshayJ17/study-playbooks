import java.util.*;

public class Main {
    // Another way: recursion with a memo, counting paths from each cell to the END (top-down).
    static final long MOD = 1_000_000_007L;
    static int R, C;
    static int[][] grid;
    static long[][] memo;   // memo[r][c] = number of paths from cell (r, c) to the end; -1 = not worked out yet

    static long ways(int r, int c) {
        if (r >= R || c >= C || grid[r][c] == 1) return 0;   // off the grid or blocked: no path from here
        if (r == R - 1 && c == C - 1) return 1;              // standing on the end: one path (stop here)
        if (memo[r][c] != -1) return memo[r][c];             // asked before: reuse the saved answer
        memo[r][c] = (ways(r + 1, c) + ways(r, c + 1)) % MOD;   // step down, or step right
        return memo[r][c];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        R = sc.nextInt();
        C = sc.nextInt();
        grid = new int[R][C];
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++) grid[r][c] = sc.nextInt();

        memo = new long[R][C];
        for (long[] row : memo) Arrays.fill(row, -1);
        System.out.println(ways(0, 0));
    }
}
