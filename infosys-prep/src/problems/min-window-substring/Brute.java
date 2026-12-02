// Brute force: from every start, grow the end until the piece covers t; keep the shortest.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();

        int bestLen = s.length() + 1;   // longer than any real window: means "nothing found yet"
        int bestStart = 0;
        for (int left = 0; left < s.length(); left++) {          // every start
            int[] need = new int[128];                           // fresh counts of t for this start
            for (char ch : t.toCharArray()) need[ch]++;
            int missing = t.length();                            // how many characters of t are not covered yet
            for (int right = left; right < s.length(); right++) {   // grow the end one character at a time
                char ch = s.charAt(right);
                if (need[ch] > 0) missing--;                     // ch was still needed
                need[ch]--;
                if (missing == 0) {                              // s[left .. right] covers all of t
                    if (right - left + 1 < bestLen) {
                        bestLen = right - left + 1;
                        bestStart = left;
                    }
                    break;                                       // longer pieces from this start are never shorter
                }
            }
        }

        if (bestLen > s.length()) System.out.println(-1);
        else System.out.println(s.substring(bestStart, bestStart + bestLen));
    }
}
