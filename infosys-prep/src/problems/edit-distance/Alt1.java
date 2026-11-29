import java.util.*;

public class Main {
    // Another way: write the "last letters" rule as a recursive function and save each answer in memo (top-down).
    static String a, b;
    static int[][] memo;   // memo[i][j] = fewest edits for the first i letters of a into the first j of b; -1 = not worked out yet

    static int edits(int i, int j) {
        if (i == 0) return j;                       // insert all j letters into an empty word
        if (j == 0) return i;                       // delete all i letters to get an empty word
        if (memo[i][j] != -1) return memo[i][j];    // asked before: reuse the saved answer
        int best;
        if (a.charAt(i - 1) == b.charAt(j - 1)) {
            best = edits(i - 1, j - 1);             // same last letter: no edit needed
        } else {
            int replace = edits(i - 1, j - 1);      // replace a's letter with b's letter
            int delete = edits(i - 1, j);           // delete a's letter
            int insert = edits(i, j - 1);           // insert b's letter
            best = 1 + Math.min(replace, Math.min(delete, insert));
        }
        memo[i][j] = best;                          // save it before returning
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        a = sc.next();   // next() reads one word, so the two words may be
        b = sc.next();   // on the same line or on two different lines
        int m = a.length(), n = b.length();

        memo = new int[m + 1][n + 1];
        for (int[] row : memo) Arrays.fill(row, -1);
        System.out.println(edits(m, n));
    }
}
