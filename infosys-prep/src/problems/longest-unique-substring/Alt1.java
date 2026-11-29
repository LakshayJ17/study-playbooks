// Another way: remember the last place each letter was seen, and jump left past the old copy in one step.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();

        int[] last = new int[128];    // last[ch] = the last place where we saw ch
        Arrays.fill(last, -1);        // -1 means "not seen yet"
        int left = 0;                 // the window is s[left .. right]
        int best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            // jump left just past the old copy of ch, but never move left backwards
            left = Math.max(left, last[ch] + 1);
            last[ch] = right;                          // remember where ch was seen most recently
            best = Math.max(best, right - left + 1);   // no repeats now, so measure the window
        }
        System.out.println(best);
    }
}
