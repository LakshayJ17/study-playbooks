import java.util.*;

public class Main {
    // Another way: union-find. Every land cell starts as its own island; touching cells merge, and each merge removes one.
    static int[] parent;

    static int find(int x) {                 // the leader of x's group
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];   // skip a level, so later searches are shorter
            x = parent[x];
        }
        return x;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt();
        int C = sc.nextInt();
        char[][] grid = new char[R][];
        for (int r = 0; r < R; r++) grid[r] = sc.next().toCharArray();   // one row such as 11000

        // cell (r, c) gets the number r * C + c; every cell starts as its own group
        parent = new int[R * C];
        for (int x = 0; x < R * C; x++) parent[x] = x;

        int islands = 0;
        int[][] back = {{-1, 0}, {0, -1}};   // the cell above and the cell on the left
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                if (grid[r][c] != '1') continue;
                islands++;                   // count this land cell as a new island for now
                // join it with the land above and on the left; both were scanned already
                for (int[] d : back) {
                    int nr = r + d[0], nc = c + d[1];
                    if (nr >= 0 && nc >= 0 && grid[nr][nc] == '1') {
                        int a = find(r * C + c), b = find(nr * C + nc);
                        if (a != b) {        // two different islands touch here
                            parent[a] = b;   // merge them into one group
                            islands--;
                        }
                    }
                }
            }
        }
        System.out.println(islands);
    }
}
