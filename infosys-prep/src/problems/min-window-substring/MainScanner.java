import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();

        int[] need = new int[128];      // need[ch] = how many more ch the window still needs (below 0 = spare copies)
        for (char ch : t.toCharArray()) need[ch]++;
        int missing = t.length();       // how many characters of t the window does not cover yet

        int left = 0;
        int bestLen = s.length() + 1;   // longer than any real window: means "nothing found yet"
        int bestStart = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            if (need[ch] > 0) missing--;            // ch was still needed, so one fewer is missing
            need[ch]--;
            while (missing == 0) {                  // s[left .. right] covers all of t: record it, then try to shrink
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                char gone = s.charAt(left);
                need[gone]++;                       // gone leaves the window
                if (need[gone] > 0) missing++;      // we just gave away a character that t needs
                left++;
            }
        }

        if (bestLen > s.length()) System.out.println(-1);
        else System.out.println(s.substring(bestStart, bestStart + bestLen));
    }
}
