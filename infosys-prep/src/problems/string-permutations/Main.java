import java.io.*;
import java.util.*;

public class Main {
    static char[] letters;                              // each letter is a "tile"; tile i is letters[i]
    static int n;                                       // how many letters
    static boolean[] used;                              // used[i] is true while tile i is in path
    static StringBuilder path = new StringBuilder();    // letters placed so far, left to right
    static StringBuilder words = new StringBuilder();   // finished words, one per line

    static void build() {
        // base case: all n letters are placed
        if (path.length() == n) {
            words.append(path).append('\n');
            return;
        }
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;                      // this tile is already in path
            // skip rule: same letter as the tile before it, and that tile is still free
            if (i > 0 && letters[i] == letters[i - 1] && !used[i - 1]) continue;
            used[i] = true;                             // choose tile i for the next letter
            path.append(letters[i]);
            build();                                    // fill the remaining letters in every possible way
            path.deleteCharAt(path.length() - 1);       // un-choose (the backtrack)
            used[i] = false;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String word = br.readLine().trim();
        // sort first: equal letters sit side by side, and the words come out in dictionary order
        letters = word.toCharArray();
        Arrays.sort(letters);
        n = letters.length;
        used = new boolean[n];
        build();
        System.out.print(words);                        // one print for up to 40,320 lines
    }
}
