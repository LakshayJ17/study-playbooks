import java.util.*;

public class Main {
    // Another way: rotate ring by ring; in each ring, four cells (top, right, bottom, left) trade places in one cycle.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] mat = new int[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) mat[i][j] = sc.nextInt();

        for (int i = 0; i < n / 2; i++) {              // ring i starts i steps in from the edge
            for (int j = i; j < n - 1 - i; j++) {      // each cell of the ring's top side, except its last corner
                int t = mat[i][j];                                 // save the top cell
                mat[i][j] = mat[n - 1 - j][i];                     // left   -> top
                mat[n - 1 - j][i] = mat[n - 1 - i][n - 1 - j];     // bottom -> left
                mat[n - 1 - i][n - 1 - j] = mat[j][n - 1 - i];     // right  -> bottom
                mat[j][n - 1 - i] = t;                             // saved top -> right
            }
        }

        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (j > 0) out.append(' ');
                out.append(mat[i][j]);
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
