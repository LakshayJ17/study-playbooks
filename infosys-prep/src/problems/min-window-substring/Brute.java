// Brute force: from every start, grow the end until the piece covers target; keep the shortest.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.next();
        String target = sc.next();

        int bestLen = text.length() + 1;   // longer than any real window: means "nothing found yet"
        int bestStart = 0;
        for (int left = 0; left < text.length(); left++) {            // every start
            int[] wanted = new int[128];                              // fresh counts of target for this start
            for (char letter : target.toCharArray()) wanted[letter]++;
            int missing = target.length();                           // how many letters of target are not covered yet
            for (int right = left; right < text.length(); right++) {  // grow the end one letter at a time
                char letter = text.charAt(right);
                if (wanted[letter] > 0) missing--;                    // the piece was short of this letter
                wanted[letter]--;
                if (missing == 0) {                                   // text[left .. right] covers all of target
                    if (right - left + 1 < bestLen) {
                        bestLen = right - left + 1;
                        bestStart = left;
                    }
                    break;                                            // longer pieces from this start are never shorter
                }
            }
        }

        if (bestLen > text.length()) System.out.println(-1);
        else System.out.println(text.substring(bestStart, bestStart + bestLen));
    }
}
