// Brute force: build all n! orders of the tiles, repeats included, then drop repeats and sort
import java.util.*;

public class Main {
    static String s;
    static int n;
    static boolean[] used;                          // used[i] is true while tile i is on the path
    static StringBuilder path = new StringBuilder(); // letters placed so far
    static TreeSet<String> words = new TreeSet<>(); // keeps one copy of each word, in dictionary order

    static void solve() {
        if (path.length() == n) {                   // all n tiles placed: one order
            words.add(path.toString());
            return;
        }
        for (int i = 0; i < n; i++) {               // any free tile can go in the next place (no skip rule)
            if (used[i]) continue;
            used[i] = true;
            path.append(s.charAt(i));
            solve();
            path.deleteCharAt(path.length() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        s = sc.next();
        n = s.length();
        used = new boolean[n];
        solve();
        StringBuilder out = new StringBuilder();
        for (String w : words) out.append(w).append('\n');
        System.out.print(out);
    }
}
