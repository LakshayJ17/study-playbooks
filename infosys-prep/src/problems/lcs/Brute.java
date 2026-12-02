// Brute force: try every subsequence of s (2^m of them) and keep the longest that is also inside t.
import java.util.*;

public class Main {
    // walk through t once, ticking off the characters of sub in order
    static boolean isSubsequence(String sub, String t) {
        int k = 0;
        for (int j = 0; j < t.length(); j++) {
            if (k < sub.length() && sub.charAt(k) == t.charAt(j)) k++;
        }
        return k == sub.length();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();
        int m = s.length();

        int best = 0;
        for (int mask = 0; mask < (1 << m); mask++) {   // each mask picks a subsequence of s: bit i = 1 keeps s[i]
            StringBuilder sub = new StringBuilder();
            for (int i = 0; i < m; i++) {
                if (((mask >> i) & 1) == 1) sub.append(s.charAt(i));
            }
            if (sub.length() > best && isSubsequence(sub.toString(), t)) best = sub.length();
        }
        System.out.println(best);
    }
}
