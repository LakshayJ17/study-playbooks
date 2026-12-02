// Another way: keep only queenCol[row] (the column used in each row) and test each square against every queen already placed.
import java.util.*;

public class Main {
    static int n;            // the board is n x n
    static int[] queenCol;   // queenCol[earlier] = the column of the queen in each earlier row

    // returns the number of ways to fill rows row, row + 1, ..., n - 1
    static int place(int row) {
        if (row == n) return 1;   // every row has a queen: one complete way
        int ways = 0;
        for (int col = 0; col < n; col++) {
            boolean safe = true;
            for (int earlier = 0; earlier < row; earlier++) {   // compare with every queen already on the board
                // same column, or as many columns apart as rows apart (same diagonal)
                if (queenCol[earlier] == col || Math.abs(queenCol[earlier] - col) == row - earlier) {
                    safe = false;
                    break;
                }
            }
            if (safe) {
                queenCol[row] = col;      // choose: the next col simply overwrites it, so no un-choose step
                ways += place(row + 1);   // explore the rows below
            }
        }
        return ways;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        queenCol = new int[n];
        System.out.println(place(0));
    }
}
