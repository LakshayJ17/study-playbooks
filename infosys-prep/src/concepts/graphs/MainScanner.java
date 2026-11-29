import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        // the Scanner is called "input" here because "sc" is used below for the start column
        Scanner input = new Scanner(System.in);
        int R = input.nextInt(), C = input.nextInt();
        input.nextLine();   // skip the rest of the number's line
        char[][] grid = new char[R][];
        for (int r = 0; r < R; r++) grid[r] = input.nextLine().trim().toCharArray();

        // find the start S and the end E
        int sr = 0, sc = 0, er = 0, ec = 0;
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++) {
                if (grid[r][c] == 'S') { sr = r; sc = c; }
                else if (grid[r][c] == 'E') { er = r; ec = c; }
            }

        int[][] dist = new int[R][C];
        for (int[] row : dist) Arrays.fill(row, -1);     // -1 means "not visited yet"
        dist[sr][sc] = 0;
        ArrayDeque<int[]> q = new ArrayDeque<>();
        q.add(new int[]{sr, sc});
        int[] dr = {-1, 1, 0, 0};                         // up, down, left, right
        int[] dc = {0, 0, -1, 1};

        while (!q.isEmpty()) {
            int[] cur = q.poll();                         // oldest cell first: that is BFS
            int r = cur[0], c = cur[1];
            if (r == er && c == ec) break;                // reached E with the fewest steps
            for (int k = 0; k < 4; k++) {
                int nr = r + dr[k], nc = c + dc[k];
                // inside the grid, not a wall, not visited before
                if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] != '#' && dist[nr][nc] == -1) {
                    dist[nr][nc] = dist[r][c] + 1;        // mark visited when we ADD it
                    q.add(new int[]{nr, nc});
                }
            }
        }
        System.out.println(dist[er][ec]);                 // still -1 if E was never reached
    }
}
