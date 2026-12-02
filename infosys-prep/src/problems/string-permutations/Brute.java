// Brute force: build all n! orders of the tiles, repeats included, then drop repeats and sort
import java.util.*;

public class Main {
    static String word;
    static int n;                                   // how many letters
    static boolean[] used;                          // used[i] is true while tile i (word[i]) is in path
    static StringBuilder path = new StringBuilder(); // letters placed so far
    static TreeSet<String> found = new TreeSet<>(); // keeps one copy of each word, in dictionary order

    static void build() {
        if (path.length() == n) {                   // all n tiles placed: one order
            found.add(path.toString());
            return;
        }
        for (int i = 0; i < n; i++) {               // any free tile can go next (no skip rule)
            if (used[i]) continue;
            used[i] = true;
            path.append(word.charAt(i));
            build();
            path.deleteCharAt(path.length() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        word = sc.next();
        n = word.length();
        used = new boolean[n];
        build();
        StringBuilder words = new StringBuilder();
        for (String each : found) words.append(each).append('\n');
        System.out.print(words);
    }
}
