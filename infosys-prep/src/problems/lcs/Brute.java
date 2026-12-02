// Brute force: try every subsequence of first (2^m of them) and keep the longest that is also inside second.
import java.util.*;

public class Main {
    // walk through text once, ticking off the letters of part in order
    static boolean isSubsequence(String part, String text) {
        int matched = 0;                       // how many letters of part we have found so far
        for (char letter : text.toCharArray()) {
            if (matched < part.length() && part.charAt(matched) == letter) matched++;
        }
        return matched == part.length();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String first = sc.next();
        String second = sc.next();
        int m = first.length();                // how many letters in first

        int best = 0;
        for (int mask = 0; mask < (1 << m); mask++) {   // each mask picks a subsequence of first: bit i = 1 keeps first[i]
            StringBuilder part = new StringBuilder();
            for (int i = 0; i < m; i++) {
                if (((mask >> i) & 1) == 1) part.append(first.charAt(i));
            }
            if (part.length() > best && isSubsequence(part.toString(), second)) best = part.length();
        }
        System.out.println(best);
    }
}
