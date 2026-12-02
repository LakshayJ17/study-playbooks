import java.io.*;
import java.util.*;

public class Main {
    static int n;                     // the board is n x n
    static boolean[] columnUsed;      // columnUsed[col]: that column has a queen
    static boolean[] slashUsed;       // slashUsed[row + col]: that "/" diagonal has a queen
    static boolean[] backslashUsed;   // backslashUsed[row - col + n - 1]: that "\" diagonal has a queen

    // returns the number of ways to fill rows row, row + 1, ..., n - 1
    static int place(int row) {
        if (row == n) return 1;       // base case: every row has a queen, so this board is one way
        int ways = 0;
        for (int col = 0; col < n; col++) {
            // (row, col) is attacked if its column or one of its two diagonals already has a queen
            if (columnUsed[col] || slashUsed[row + col] || backslashUsed[row - col + n - 1]) continue;
            // choose: put a queen here and mark its column and both diagonals
            columnUsed[col] = true;
            slashUsed[row + col] = true;
            backslashUsed[row - col + n - 1] = true;
            // explore: count every way to fill the rows below
            ways += place(row + 1);
            // un-choose: lift the queen, so the next column starts clean
            columnUsed[col] = false;
            slashUsed[row + col] = false;
            backslashUsed[row - col + n - 1] = false;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); n = (int) in.nval;
        columnUsed = new boolean[n];
        slashUsed = new boolean[2 * n - 1];
        backslashUsed = new boolean[2 * n - 1];
        System.out.println(place(0));
    }
}
