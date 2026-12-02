// Brute force: for each letter of s, find and cross out an unused copy of it in t.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();

        if (s.length() != t.length()) {
            System.out.println("NO");            // different lengths can never use the same letters
            return;
        }

        boolean[] used = new boolean[t.length()];   // used[j] becomes true once t[j] is crossed out
        for (char ch : s.toCharArray()) {
            boolean found = false;
            for (int j = 0; j < t.length(); j++) {  // walk t to find an unused copy of ch
                if (!used[j] && t.charAt(j) == ch) {
                    used[j] = true;              // cross it out so it is not used twice
                    found = true;
                    break;
                }
            }
            if (!found) {
                System.out.println("NO");        // ch has no partner left in t
                return;
            }
        }
        System.out.println("YES");               // every letter of s found its own partner in t
    }
}
