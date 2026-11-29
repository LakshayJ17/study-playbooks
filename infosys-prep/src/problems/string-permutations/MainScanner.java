import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    static char[] letters;
    static int n;
    static boolean[] used;                              // used[i] is true while letters[i] is on the path
    static StringBuilder path = new StringBuilder();    // letters placed so far, left to right
    static StringBuilder out = new StringBuilder();     // finished arrangements

    static void solve() {
        // base case: all n letters are placed
        if (path.length() == n) {
            out.append(path).append('\n');
            return;
        }
        for (int i = 0; i < n; i++) {
            if (used[i]) continue;                      // this tile is already on the path
            // skip rule: same letter as the tile before it, and that tile is still free
            if (i > 0 && letters[i] == letters[i - 1] && !used[i - 1]) continue;
            used[i] = true;                             // choose letters[i] for the next place
            path.append(letters[i]);
            solve();                                    // explore every way to fill the rest
            path.deleteCharAt(path.length() - 1);       // un-choose (the backtrack)
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        // sort first: equal letters sit side by side, and the output comes out in dictionary order
        letters = s.toCharArray();
        Arrays.sort(letters);
        n = letters.length;
        used = new boolean[n];
        solve();
        System.out.print(out);                          // one print for up to 40,320 lines
    }
}
