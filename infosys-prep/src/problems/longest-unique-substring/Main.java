import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String text = br.readLine().trim();   // the string of letters

        int[] count = new int[128];   // count[letter] = how many times it is inside the window (one box per ASCII character)
        int left = 0;                 // the window is text[left .. right]
        int longest = 0;              // the longest window with no repeats seen so far
        for (int right = 0; right < text.length(); right++) {
            char letter = text.charAt(right);
            count[letter]++;                          // grow: the new letter comes in on the right
            while (count[letter] > 1) {               // this letter is now in the window twice
                count[text.charAt(left)]--;           // shrink: the leftmost letter leaves
                left++;
            }
            longest = Math.max(longest, right - left + 1);   // no repeats now, so measure the window
        }
        System.out.println(longest);
    }
}
