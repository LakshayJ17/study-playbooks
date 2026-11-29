import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int R = (int) in.nval;
        in.nextToken(); int C = (int) in.nval;
        int[][] grid = new int[R][C];
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                in.nextToken(); grid[r][c] = (int) in.nval;
            }
        }

        int[] dr = {-1, 1, 0, 0};   // up, down, left, right
        int[] dc = {0, 0, -1, 1};

        // every rotten orange goes into the queue first: they all start at minute 0
        ArrayDeque<int[]> queue = new ArrayDeque<>();
        int fresh = 0;
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                if (grid[r][c] == 2) queue.add(new int[]{r, c});
                else if (grid[r][c] == 1) fresh++;
            }
        }

        int minutes = 0;
        while (!queue.isEmpty() && fresh > 0) {
            minutes++;                          // one more minute passes
            // spread only from the oranges that were rotten when this minute began
            int size = queue.size();            // Python: len(queue), measured once
            for (int s = 0; s < size; s++) {
                int[] cell = queue.poll();
                int r = cell[0], c = cell[1];
                for (int k = 0; k < 4; k++) {
                    int nr = r + dr[k], nc = c + dc[k];
                    if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) {
                        grid[nr][nc] = 2;       // rots now; marked at once, so added once
                        fresh--;
                        queue.add(new int[]{nr, nc});
                    }
                }
            }
        }

        if (fresh > 0) System.out.println(-1);  // a fresh orange can never be reached
        else System.out.println(minutes);
    }
}
