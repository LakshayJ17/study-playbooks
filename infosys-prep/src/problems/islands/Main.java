import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int R = Integer.parseInt(st.nextToken());
        int C = Integer.parseInt(st.nextToken());
        char[][] grid = new char[R][];
        for (int r = 0; r < R; r++) {
            String line = br.readLine().trim();
            while (line.isEmpty()) line = br.readLine().trim();   // skip blank lines
            grid[r] = line.toCharArray();
        }

        int[] dr = {-1, 1, 0, 0};   // up, down, left, right
        int[] dc = {0, 0, -1, 1};
        int islands = 0;

        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                if (grid[r][c] != '1') continue;
                islands++;                    // new, unvisited land: a new island
                grid[r][c] = '0';             // sink it so we never count it again
                ArrayDeque<int[]> queue = new ArrayDeque<>();
                queue.add(new int[]{r, c});
                while (!queue.isEmpty()) {
                    int[] cell = queue.poll();
                    int cr = cell[0], cc = cell[1];   // the cell we take out of the queue
                    for (int k = 0; k < 4; k++) {
                        int nr = cr + dr[k], nc = cc + dc[k];
                        if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] == '1') {
                            grid[nr][nc] = '0';   // mark when adding, not when removing
                            queue.add(new int[]{nr, nc});
                        }
                    }
                }
            }
        }
        System.out.println(islands);
    }
}
