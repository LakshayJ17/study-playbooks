import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt();
        int C = sc.nextInt();
        char[][] grid = new char[R][];
        for (int r = 0; r < R; r++) {
            String line = sc.next();   // one row such as 11110 (next() also skips blank lines)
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
