import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static boolean[] cols;   // cols[c]: column c already has a queen
    static boolean[] sums;   // sums[r + c]: that "/" diagonal has a queen
    static boolean[] diffs;  // diffs[r - c + n - 1]: that "\" diagonal has a queen

    // returns the number of ways to fill rows row, row + 1, ..., n - 1
    static int place(int row) {
        if (row == n) return 1;   // base case: every row has a queen
        int ways = 0;
        for (int c = 0; c < n; c++) {
            // (row, c) is attacked if its column or one of its two diagonals is taken
            if (cols[c] || sums[row + c] || diffs[row - c + n - 1]) continue;
            // choose: put a queen here and mark its column and diagonals
            cols[c] = true;
            sums[row + c] = true;
            diffs[row - c + n - 1] = true;
            // explore: count every way to fill the rows below
            ways += place(row + 1);
            // un-choose: lift the queen so the next column starts clean
            cols[c] = false;
            sums[row + c] = false;
            diffs[row - c + n - 1] = false;
        }
        return ways;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); n = (int) in.nval;
        cols = new boolean[n];
        sums = new boolean[2 * n - 1];
        diffs = new boolean[2 * n - 1];
        System.out.println(place(0));
    }
}
