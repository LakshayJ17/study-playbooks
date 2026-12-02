import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String text = br.readLine().trim();     // the long text
        String target = br.readLine().trim();   // the letters the window must contain

        int[] wanted = new int[128];      // wanted[letter] = how many more copies the window still needs (below 0 = spare copies)
        for (char letter : target.toCharArray()) wanted[letter]++;
        int missing = target.length();    // how many letters of target the window does not cover yet

        int left = 0;
        int bestLen = text.length() + 1;  // longer than any real window: means "nothing found yet"
        int bestStart = 0;
        for (int right = 0; right < text.length(); right++) {
            char letter = text.charAt(right);           // this letter comes into the window
            if (wanted[letter] > 0) missing--;          // the window was short of it, so one fewer is missing
            wanted[letter]--;
            while (missing == 0) {                      // text[left .. right] covers all of target: record it, then try to shrink
                if (right - left + 1 < bestLen) {
                    bestLen = right - left + 1;
                    bestStart = left;
                }
                char leaving = text.charAt(left);       // this letter leaves the window from the left
                wanted[leaving]++;
                if (wanted[leaving] > 0) missing++;     // we just gave away a letter that target needs
                left++;
            }
        }

        if (bestLen > text.length()) System.out.println(-1);
        else System.out.println(text.substring(bestStart, bestStart + bestLen));
    }
}
