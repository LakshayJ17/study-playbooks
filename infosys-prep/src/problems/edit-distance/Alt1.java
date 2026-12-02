import java.util.*;

public class Main {
    // Another way: write the "last letters" rule as a recursive function and save each answer (top-down).
    static String source, target;
    static int[][] saved;   // saved[i][j] = fewest edits for the first i letters of source into the first j of target; -1 = not worked out yet

    static int edits(int i, int j) {
        if (i == 0) return j;                       // insert all j letters into an empty word
        if (j == 0) return i;                       // delete all i letters to get an empty word
        if (saved[i][j] != -1) return saved[i][j];  // asked before: reuse the saved answer
        int best;
        if (source.charAt(i - 1) == target.charAt(j - 1)) {
            best = edits(i - 1, j - 1);             // same last letter: no edit needed
        } else {
            int replace = edits(i - 1, j - 1);      // replace the last letter of source with target's
            int delete = edits(i - 1, j);           // delete the last letter of source
            int insert = edits(i, j - 1);           // insert the last letter of target
            best = 1 + Math.min(replace, Math.min(delete, insert));
        }
        saved[i][j] = best;                         // save it before returning
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        source = sc.next();   // next() reads one word, so the two words may be
        target = sc.next();   // on the same line or on two different lines
        int m = source.length(), n = target.length();

        saved = new int[m + 1][n + 1];
        for (int[] row : saved) Arrays.fill(row, -1);
        System.out.println(edits(m, n));
    }
}
