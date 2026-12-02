import java.util.*;

public class Main {
    // Another way: count each letter, then for every spot try each letter a to z that still has a free tile.
    static int n;                                       // how many letters
    static int[] count = new int[26];                   // count[letter] = free tiles of that letter (letter 0 is 'a')
    static StringBuilder path = new StringBuilder();    // letters placed so far, left to right
    static StringBuilder words = new StringBuilder();   // finished words, one per line

    static void build() {
        // base case: all n letters are placed
        if (path.length() == n) {
            words.append(path).append('\n');
            return;
        }
        for (int letter = 0; letter < 26; letter++) {   // try a to z in order, so the words come out in dictionary order
            if (count[letter] == 0) continue;           // no free tile with this letter
            count[letter]--;                            // choose this letter for the next spot
            path.append((char) ('a' + letter));
            build();                                    // fill the remaining letters in every possible way
            path.deleteCharAt(path.length() - 1);       // un-choose (the backtrack)
            count[letter]++;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String word = sc.next();
        n = word.length();
        for (char tile : word.toCharArray()) count[tile - 'a']++;
        build();
        System.out.print(words);                        // one print for up to 40,320 lines
    }
}
