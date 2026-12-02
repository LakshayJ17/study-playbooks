// Brute force: plain recursion on the last letters, trying all three edits at every mismatch (no table).
import java.util.*;

public class Main {
    static String source, target;

    // the fewest edits to turn the first i letters of source into the first j letters of target
    static int edits(int i, int j) {
        if (i == 0) return j;                             // insert all j letters into an empty word
        if (j == 0) return i;                             // delete all i letters
        if (source.charAt(i - 1) == target.charAt(j - 1)) {
            return edits(i - 1, j - 1);                   // same last letter: no edit needed
        }
        int replace = edits(i - 1, j - 1);                // replace the last letter of source with target's
        int delete = edits(i - 1, j);                     // delete the last letter of source
        int insert = edits(i, j - 1);                     // insert the last letter of target
        return 1 + Math.min(replace, Math.min(delete, insert));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        source = sc.next();
        target = sc.next();
        System.out.println(edits(source.length(), target.length()));
    }
}
