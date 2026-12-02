// Brute force: simulate minute by minute, scanning the whole grid each minute
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt(), C = sc.nextInt();
        int[][] grid = new int[R][C];
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++) grid[r][c] = sc.nextInt();

        int[] dr = {-1, 1, 0, 0};   // up, down, left, right
        int[] dc = {0, 0, -1, 1};

        int minutes = 0;
        while (true) {
            int fresh = 0;
            for (int r = 0; r < R; r++)
                for (int c = 0; c < C; c++) if (grid[r][c] == 1) fresh++;
            if (fresh == 0) {
                System.out.println(minutes);      // nothing fresh is left
                return;
            }
            int[][] nextGrid = new int[R][C];     // a copy, so new rot waits for the next minute
            for (int r = 0; r < R; r++) nextGrid[r] = grid[r].clone();
            boolean changed = false;
            for (int r = 0; r < R; r++) {
                for (int c = 0; c < C; c++) {
                    if (grid[r][c] != 1) continue;
                    for (int k = 0; k < 4; k++) { // does this fresh orange touch a rotten one?
                        int nr = r + dr[k], nc = c + dc[k];
                        if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 2) {
                            nextGrid[r][c] = 2;
                            changed = true;
                            break;
                        }
                    }
                }
            }
            if (!changed) {
                System.out.println(-1);           // fresh oranges are left, but none can rot any more
                return;
            }
            grid = nextGrid;
            minutes++;
        }
    }
}
