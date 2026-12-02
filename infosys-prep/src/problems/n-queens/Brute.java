// Brute force: try every board with one queen per row and per column, then check the diagonals.
import java.util.*;

public class Main {
    static int n;                // the board is n x n
    static int ways = 0;
    static int[] queenCol;       // queenCol[row] = the column of the queen in that row
    static boolean[] used;       // used[col]: that column is already given to an earlier row

    // true if no two queens share a diagonal (as many columns apart as rows apart)
    static boolean safe() {
        for (int upper = 0; upper < n; upper++)
            for (int lower = upper + 1; lower < n; lower++)
                if (Math.abs(queenCol[upper] - queenCol[lower]) == lower - upper) return false;
        return true;
    }

    // give each row a column that is not used yet: this lists every order of the columns
    static void build(int row) {
        if (row == n) {               // a full board: check it only now
            if (safe()) ways++;
            return;
        }
        for (int col = 0; col < n; col++) {
            if (used[col]) continue;
            used[col] = true;
            queenCol[row] = col;
            build(row + 1);
            used[col] = false;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        queenCol = new int[n];
        used = new boolean[n];
        build(0);
        System.out.println(ways);
    }
}
