import java.util.*;

public class Main {
    // Another way: no counting of queue levels. Each orange in the queue carries the minute it rotted; the answer is the biggest minute.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt();
        int C = sc.nextInt();
        int[][] grid = new int[R][C];
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                grid[r][c] = sc.nextInt();
            }
        }

        int[] dr = {-1, 1, 0, 0};   // up, down, left, right
        int[] dc = {0, 0, -1, 1};

        ArrayDeque<int[]> queue = new ArrayDeque<>();   // each entry is {r, c, t}
        int fresh = 0;
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                if (grid[r][c] == 2) queue.add(new int[]{r, c, 0});   // rotten at the start: minute 0
                else if (grid[r][c] == 1) fresh++;
            }
        }

        int minutes = 0;
        while (!queue.isEmpty()) {
            int[] cell = queue.poll();
            int r = cell[0], c = cell[1], t = cell[2];   // this orange rotted at minute t
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2;               // its neighbour rots one minute later
                    fresh--;
                    queue.add(new int[]{nr, nc, t + 1});
                    minutes = Math.max(minutes, t + 1);
                }
            }
        }

        if (fresh > 0) System.out.println(-1);
        else System.out.println(minutes);
    }
}
