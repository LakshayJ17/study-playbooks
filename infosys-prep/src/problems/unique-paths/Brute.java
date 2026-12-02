// Brute force: walk every path one by one (down or right) and count those that reach the end
import java.util.*;

public class Main {
    static final long MOD = 1_000_000_007L;
    static int R, C;
    static int[][] grid;

    // the number of paths from (r, c) to the end
    static long walk(int r, int c) {
        if (r >= R || c >= C || grid[r][c] == 1) return 0;   // off the grid or blocked: a dead end
        if (r == R - 1 && c == C - 1) return 1;              // reached the end: one path
        return walk(r + 1, c) + walk(r, c + 1);              // try a step down, then a step right
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        R = sc.nextInt();
        C = sc.nextInt();
        grid = new int[R][C];
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++) grid[r][c] = sc.nextInt();
        System.out.println(walk(0, 0) % MOD);
    }
}
