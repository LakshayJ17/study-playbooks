import java.util.*;

public class Main {
    // Another way: recursion with a memo, counting paths from each cell to the END (top-down).
    static final long MOD = 1_000_000_007L;
    static int rows, cols;      // the size of the grid
    static int[][] grid;        // 1 = blocked, 0 = open
    static long[][] memo;       // memo[i][j] = number of paths from cell (i, j) to the end; -1 = not worked out yet

    static long ways(int i, int j) {
        if (i >= rows || j >= cols || grid[i][j] == 1) return 0;   // off the grid or blocked: no path from here
        if (i == rows - 1 && j == cols - 1) return 1;              // standing on the end: one path (stop here)
        if (memo[i][j] != -1) return memo[i][j];                   // asked before: reuse the saved answer
        memo[i][j] = (ways(i + 1, j) + ways(i, j + 1)) % MOD;      // step down, or step right
        return memo[i][j];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        rows = sc.nextInt();
        cols = sc.nextInt();
        grid = new int[rows][cols];
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++) grid[i][j] = sc.nextInt();

        memo = new long[rows][cols];
        for (long[] row : memo) Arrays.fill(row, -1);
        System.out.println(ways(0, 0));
    }
}
