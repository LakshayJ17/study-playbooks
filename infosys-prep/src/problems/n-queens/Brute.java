// Brute force: try every board with one queen per row and per column, then check the diagonals.
import java.util.*;

public class Main {
    static int n;
    static int ways = 0;
    static int[] queen;      // queen[r] = column of the queen in row r
    static boolean[] used;   // used[c]: column c is already given to an earlier row

    // true if no two queens share a diagonal (as many columns apart as rows apart)
    static boolean safe() {
        for (int r1 = 0; r1 < n; r1++)
            for (int r2 = r1 + 1; r2 < n; r2++)
                if (Math.abs(queen[r1] - queen[r2]) == r2 - r1) return false;
        return true;
    }

    // give each row a column that is not used yet: this lists every order of the columns
    static void build(int row) {
        if (row == n) {               // a full board: check it only now
            if (safe()) ways++;
            return;
        }
        for (int c = 0; c < n; c++) {
            if (used[c]) continue;
            used[c] = true;
            queen[row] = c;
            build(row + 1);
            used[c] = false;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        queen = new int[n];
        used = new boolean[n];
        build(0);
        System.out.println(ways);
    }
}
