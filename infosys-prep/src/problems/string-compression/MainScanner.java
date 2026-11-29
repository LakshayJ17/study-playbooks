import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();                      // the word (no spaces inside)
        int n = s.length();

        StringBuilder out = new StringBuilder();   // grows the answer without copying it each time
        int i = 0;                                 // where the current run of equal letters starts
        while (i < n) {
            int j = i;
            while (j < n && s.charAt(j) == s.charAt(i)) {   // move j past every letter equal to s[i]
                j++;
            }
            out.append(s.charAt(i));               // the letter of this run
            out.append(j - i);                     // its length: places i .. j-1, so j - i letters
            i = j;                                 // the next run starts where this one stopped
        }

        System.out.println(out);
    }
}
