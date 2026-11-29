import java.util.*;

public class Main {
    // Another way: count each letter, then at every place try each letter a to z that still has a free tile.
    static int n;
    static int[] count = new int[26];                   // count[c] = how many tiles of letter c are still free (c = 0 for 'a')
    static StringBuilder path = new StringBuilder();    // letters placed so far, left to right
    static StringBuilder out = new StringBuilder();     // finished arrangements

    static void solve() {
        // base case: all n letters are placed
        if (path.length() == n) {
            out.append(path).append('\n');
            return;
        }
        for (int c = 0; c < 26; c++) {                  // try the letters a to z, so the words come out in dictionary order
            if (count[c] == 0) continue;                // no free tile with this letter
            count[c]--;                                 // choose letter c for the next place
            path.append((char) ('a' + c));
            solve();                                    // explore every way to fill the rest
            path.deleteCharAt(path.length() - 1);       // un-choose (the backtrack)
            count[c]++;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        n = s.length();
        for (char ch : s.toCharArray()) count[ch - 'a']++;
        solve();
        System.out.print(out);                          // one print for up to 40,320 lines
    }
}
