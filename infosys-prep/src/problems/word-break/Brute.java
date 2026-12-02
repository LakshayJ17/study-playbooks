// Brute force: try every dictionary word as the next piece, with no memory
import java.util.*;

public class Main {
    static String s;
    static String[] words;
    static int m;

    // can the letters from place `start` to the end be cut into words?
    static boolean can(int start) {
        if (start == m) return true;                          // nothing left: the cutting worked
        for (String w : words)
            if (s.startsWith(w, start) && can(start + w.length()))
                return true;                                  // w fits here, and the rest can be cut too
        return false;                                         // no word works from here
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        s = sc.next();
        int n = sc.nextInt();
        words = new String[n];
        for (int i = 0; i < n; i++) words[i] = sc.next();
        m = s.length();
        System.out.println(can(0) ? "Yes" : "No");
    }
}
