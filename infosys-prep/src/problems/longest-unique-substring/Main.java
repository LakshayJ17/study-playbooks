import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String s = br.readLine().trim();

        int[] count = new int[128];   // one counter for every ASCII character, all 0 at the start
        int left = 0;                 // the window is s[left .. right]
        int best = 0;
        for (int right = 0; right < s.length(); right++) {
            char ch = s.charAt(right);
            count[ch]++;                          // grow: the new letter comes in on the right
            while (count[ch] > 1) {               // ch is now in the window twice
                count[s.charAt(left)]--;          // shrink: the leftmost letter leaves
                left++;
            }
            best = Math.max(best, right - left + 1);   // no repeats now, so measure the window
        }
        System.out.println(best);
    }
}
