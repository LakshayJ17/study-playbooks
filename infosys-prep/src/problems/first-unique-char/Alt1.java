import java.util.*;

public class Main {
    // Another way: one pass that remembers each character's first position, then pick the earliest one with count 1.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();   // one word, no spaces

        int[] firstSeen = new int[256];   // firstSeen[letter] = position where it first appears (-1 = not seen)
        int[] count = new int[256];
        Arrays.fill(firstSeen, -1);
        for (int i = 0; i < word.length(); i++) {
            char letter = word.charAt(i);
            if (firstSeen[letter] == -1) firstSeen[letter] = i;
            count[letter]++;
        }

        // the boxes are in character-code order, so compare positions to get back to word order
        int best = -1;   // position in the word of the answer so far (-1 = none yet)
        for (int code = 0; code < 256; code++) {
            if (count[code] == 1 && (best == -1 || firstSeen[code] < best)) best = firstSeen[code];
        }

        if (best != -1) System.out.println(word.charAt(best));
        else System.out.println(-1);
    }
}
