// Brute force: count the run at the front of the word, write it, cut it off, repeat
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();

        StringBuilder out = new StringBuilder();
        while (s.length() > 0) {                                     // until no letters are left
            int k = 1;
            while (k < s.length() && s.charAt(k) == s.charAt(0)) k++; // copies of s[0] at the front
            out.append(s.charAt(0)).append(k);                       // the letter and its run length
            s = s.substring(k);                                      // cut the run off (copies the rest)
        }

        System.out.println(out);
    }
}
