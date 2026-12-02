// Brute force: walk every path one by one (down or right) and count those that reach the end
import java.util.*;

public class Main {
    static final long MOD = 1_000_000_007L;
    static int rows, cols;      // the size of the grid
    static int[][] grid;        // 1 = blocked, 0 = open

    // the number of paths from cell (i, j) to the end
    static long walk(int i, int j) {
        if (i >= rows || j >= cols || grid[i][j] == 1) return 0;   // off the grid or blocked: a dead end
        if (i == rows - 1 && j == cols - 1) return 1;              // reached the end: one path
        return walk(i + 1, j) + walk(i, j + 1);                    // try a step down, then a step right
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        rows = sc.nextInt();
        cols = sc.nextInt();
        grid = new int[rows][cols];
        for (int i = 0; i < rows; i++)
            for (int j = 0; j < cols; j++) grid[i][j] = sc.nextInt();
        System.out.println(walk(0, 0) % MOD);
    }
}
