// Brute force: try every rectangle and check that all its cells are 1.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt(), C = sc.nextInt();
        int[][] grid = new int[R][C];
        for (int r = 0; r < R; r++)
            for (int c = 0; c < C; c++) grid[r][c] = sc.nextInt();
        int best = 0;
        // try every rectangle: top row r1, bottom row r2, left column c1, right column c2
        for (int r1 = 0; r1 < R; r1++)
            for (int r2 = r1; r2 < R; r2++)
                for (int c1 = 0; c1 < C; c1++)
                    for (int c2 = c1; c2 < C; c2++) {
                        boolean allOnes = true;
                        for (int r = r1; r <= r2; r++)            // check every cell inside it
                            for (int c = c1; c <= c2; c++)
                                if (grid[r][c] == 0) allOnes = false;
                        if (allOnes) best = Math.max(best, (r2 - r1 + 1) * (c2 - c1 + 1));
                    }
        System.out.println(best);
    }
}
