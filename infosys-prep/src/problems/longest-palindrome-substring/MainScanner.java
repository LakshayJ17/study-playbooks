import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();              // the word (no spaces inside)
        int n = s.length();

        int start = 0, best = 1;           // the best palindrome so far is s[start .. start + best - 1]
        for (int c = 0; c < n; c++) {      // c = the centre
            for (int k = 0; k < 2; k++) {  // k = 0: odd length, centred on s[c]; k = 1: even length, between s[c] and s[c+1]
                int lo = c, hi = c + k;
                while (lo >= 0 && hi < n && s.charAt(lo) == s.charAt(hi)) {   // both ends match: grow one step on each side
                    lo--;
                    hi++;
                }
                // the loop stopped one step too far on each side, so the palindrome is s[lo+1 .. hi-1]
                if (hi - lo - 1 > best) {  // strictly longer only, so a tie keeps the earlier start
                    best = hi - lo - 1;
                    start = lo + 1;
                }
            }
        }

        System.out.println(s.substring(start, start + best));
    }
}
