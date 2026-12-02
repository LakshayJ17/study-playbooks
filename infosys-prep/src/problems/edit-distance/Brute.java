// Brute force: plain recursion on the last letters, trying all three edits at every mismatch (no table).
import java.util.*;

public class Main {
    static String a, b;

    // fewest edits to turn the first i letters of a into the first j letters of b
    static int edits(int i, int j) {
        if (i == 0) return j;                             // insert all j letters into an empty word
        if (j == 0) return i;                             // delete all i letters
        if (a.charAt(i - 1) == b.charAt(j - 1)) {
            return edits(i - 1, j - 1);                   // same last letter: no edit needed
        }
        int replace = edits(i - 1, j - 1);                // replace a's letter with b's letter
        int delete = edits(i - 1, j);                     // delete a's letter
        int insert = edits(i, j - 1);                     // insert b's letter
        return 1 + Math.min(replace, Math.min(delete, insert));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        a = sc.next();
        b = sc.next();
        System.out.println(edits(a.length(), b.length()));
    }
}
