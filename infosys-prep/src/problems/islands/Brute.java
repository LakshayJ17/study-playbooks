// Brute force: give each land cell its own label and let the smallest label spread until nothing changes.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt();
        int C = sc.nextInt();
        char[][] grid = new char[R][];
        for (int r = 0; r < R; r++) grid[r] = sc.next().toCharArray();

        int[] dr = {-1, 1, 0, 0};   // up, down, left, right
        int[] dc = {0, 0, -1, 1};

        // every land cell starts with its own label r * C + c; water gets -1
        int[][] label = new int[R][C];
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++)
                label[r][c] = grid[r][c] == '1' ? r * C + c : -1;

        boolean changed = true;
        while (changed) {                    // repeat whole passes until nothing changes
            changed = false;
            for (int r = 0; r < R; r++) {
                for (int c = 0; c < C; c++) {
                    if (label[r][c] == -1) continue;
                    for (int k = 0; k < 4; k++) {   // take the smallest label of a land neighbour
                        int nr = r + dr[k], nc = c + dc[k];
                        if (nr >= 0 && nr < R && nc >= 0 && nc < C && label[nr][nc] != -1 && label[nr][nc] < label[r][c]) {
                            label[r][c] = label[nr][nc];
                            changed = true;
                        }
                    }
                }
            }
        }

        // now every island shares one label: count the different labels
        HashSet<Integer> labels = new HashSet<>();
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++)
                if (label[r][c] != -1) labels.add(label[r][c]);
        int islands = labels.size();
        System.out.println(islands);
    }
}
