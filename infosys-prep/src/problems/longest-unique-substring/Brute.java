// Brute force: try every block text[i..j], keeping a set of the letters seen since i.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.next();               // the string of letters
        int n = text.length();                 // how many letters

        int longest = 0;
        for (int i = 0; i < n; i++) {                   // every start
            HashSet<Character> seen = new HashSet<>();  // the letters of text[i..j]
            boolean good = true;                        // text[i..j] has no repeated letter so far
            for (int j = i; j < n; j++) {               // every end
                char letter = text.charAt(j);
                if (seen.contains(letter)) good = false;   // a repeat: this block and every longer one from i are bad
                seen.add(letter);
                if (good) longest = Math.max(longest, j - i + 1);
            }
        }
        System.out.println(longest);
    }
}
