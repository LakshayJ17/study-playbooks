/*
 * Are Two Words Anagrams?
 *
 * Input:
 *   line 1: the word s
 *   line 2: the word t
 * Output:
 *   YES if s and t use the same letters,
 *   each the same number of times,
 *   otherwise NO
 *
 * Limits: each word has 1 to 10^5 small
 *         letters, a to z
 *
 * Sample input:
 *   listen
 *   silent
 * Sample output:
 *   YES
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return true for YES, false for NO.
    static boolean solve(String s, String t) {
        // your code here

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();

        System.out.println(solve(s, t) ? "YES" : "NO");
    }
}
