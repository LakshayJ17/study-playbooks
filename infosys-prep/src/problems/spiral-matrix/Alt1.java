import java.util.*;

public class Main {
    // Another way: walk like a robot; go straight, and turn right when the next cell is outside or already printed.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt(), c = sc.nextInt();
        int[][] mat = new int[r][c];
        for (int i = 0; i < r; i++)
            for (int j = 0; j < c; j++) mat[i][j] = sc.nextInt();

        int[] dr = {0, 1, 0, -1};          // the four directions in turning order: right, down, left, up
        int[] dc = {1, 0, -1, 0};
        boolean[][] seen = new boolean[r][c];
        int i = 0, j = 0, d = 0;           // current cell and current direction (0 = right)
        StringBuilder out = new StringBuilder();
        for (int step = 0; step < r * c; step++) {   // every cell is printed exactly once
            out.append(mat[i][j]).append(' ');
            seen[i][j] = true;
            int ni = i + dr[d], nj = j + dc[d];      // the next cell straight ahead
            if (ni < 0 || ni >= r || nj < 0 || nj >= c || seen[ni][nj]) {   // a wall or a printed cell: turn right
                d = (d + 1) % 4;
                ni = i + dr[d];
                nj = j + dc[d];
            }
            i = ni;
            j = nj;
        }

        System.out.println(out.toString().trim());
    }
}
