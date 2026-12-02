/*
 * Palindrome Sentence Check
 *
 * Input:
 *   line 1: the sentence s (it can have
 *           spaces, commas and other signs)
 * Output:
 *   YES if s reads the same both ways when
 *   you ignore case and every character
 *   that is not a letter or digit,
 *   otherwise NO (no letters or digits at
 *   all counts as YES)
 *
 * Limits: s has up to 10^5 characters
 *
 * Sample input:
 *   A man, a plan, a canal: Panama
 * Sample output:
 *   YES
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return true for YES, false for NO.
    static boolean solve(String s) {
        // your code here

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine();   // the whole line, spaces included

        System.out.println(solve(s) ? "YES" : "NO");
    }
}
