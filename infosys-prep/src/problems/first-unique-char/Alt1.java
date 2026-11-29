import java.util.*;

public class Main {
    // Another way: one pass that remembers each character's first position, then pick the earliest one with count 1.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();   // the word (no spaces inside)

        int[] first = new int[256];   // first[ch] = position where ch first appears (-1 = not seen)
        int[] count = new int[256];
        Arrays.fill(first, -1);
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (first[ch] == -1) first[ch] = i;
            count[ch]++;
        }

        // the boxes are in character-code order, so compare positions to restore word order
        int best = -1;   // position in s of the answer so far (-1 = none yet)
        for (int ch = 0; ch < 256; ch++) {
            if (count[ch] == 1 && (best == -1 || first[ch] < best)) best = first[ch];
        }

        if (best != -1) System.out.println(s.charAt(best));
        else System.out.println(-1);
    }
}
