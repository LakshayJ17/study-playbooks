// Another way: remember the last position each letter was seen, and jump left past the old copy in one step.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.nextLine().trim();   // the string of letters

        int[] last = new int[128];    // last[letter] = the last position where we saw this letter
        Arrays.fill(last, -1);        // -1 means "not seen yet"
        int left = 0;                 // the window is text[left .. right]
        int longest = 0;
        for (int right = 0; right < text.length(); right++) {
            char letter = text.charAt(right);
            // jump left just past the old copy of this letter, but never move left backwards
            left = Math.max(left, last[letter] + 1);
            last[letter] = right;                            // remember where this letter was seen most recently
            longest = Math.max(longest, right - left + 1);   // no repeats now, so measure the window
        }
        System.out.println(longest);
    }
}
