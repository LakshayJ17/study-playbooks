// Brute force: fill a second grid, putting each number straight into its new place
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) mat[i][j] = sc.nextInt();

        int[][] rot = new int[n][n];                     // the second n x n grid
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                rot[j][n - 1 - i] = mat[i][j];           // row i, column j -> row j, column n-1-i
            }
        }

        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (j > 0) out.append(' ');
                out.append(rot[i][j]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
