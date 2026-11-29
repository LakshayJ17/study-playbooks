// Another way: keep only queen[r] (the column used in row r) and test each square against every queen already placed.
import java.util.*;

public class Main {
    static int n;
    static int[] queen;   // queen[r] = the column of the queen in row r, for every row r above the current one

    // returns the number of ways to fill rows row, row + 1, ..., n - 1
    static int place(int row) {
        if (row == n) return 1;   // every row has a queen: one complete way
        int ways = 0;
        for (int c = 0; c < n; c++) {
            boolean safe = true;
            for (int r = 0; r < row; r++) {   // compare with every queen already on the board
                // same column, or as many columns apart as rows apart (same diagonal)
                if (queen[r] == c || Math.abs(queen[r] - c) == row - r) {
                    safe = false;
                    break;
                }
            }
            if (safe) {
                queen[row] = c;           // choose: the next c simply overwrites it, so no un-choose step
                ways += place(row + 1);   // explore the rows below
            }
        }
        return ways;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        queen = new int[n];
        System.out.println(place(0));
    }
}
