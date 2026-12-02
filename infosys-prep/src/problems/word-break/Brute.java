// Brute force: try every dictionary word as the next piece, with no memory
import java.util.*;

public class Main {
    static String text;                 // the long word with no spaces
    static String[] words;
    static int m;                       // how many letters in text

    // can the letters from position `start` to the end be cut into words?
    static boolean can(int start) {
        if (start == m) return true;                             // nothing left: the cutting worked
        for (String word : words)
            if (text.startsWith(word, start) && can(start + word.length()))
                return true;                                     // this word fits here, and the rest can be cut too
        return false;                                            // no word works from here
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        text = sc.next();
        int n = sc.nextInt();                                    // how many dictionary words
        words = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = sc.next();
        }
        m = text.length();
        System.out.println(can(0) ? "Yes" : "No");
    }
}
