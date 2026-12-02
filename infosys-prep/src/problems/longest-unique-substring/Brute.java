// Brute force: try every piece s[i..j], keeping a set of the letters seen since i.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int n = s.length();

        int best = 0;
        for (int i = 0; i < n; i++) {                   // every start
            HashSet<Character> seen = new HashSet<>();  // the letters of s[i..j]
            boolean good = true;                        // s[i..j] has no repeated letter so far
            for (int j = i; j < n; j++) {               // every end
                char ch = s.charAt(j);
                if (seen.contains(ch)) good = false;    // a repeat: this piece and every longer one from i are bad
                seen.add(ch);
                if (good) best = Math.max(best, j - i + 1);
            }
        }
        System.out.println(best);
    }
}
