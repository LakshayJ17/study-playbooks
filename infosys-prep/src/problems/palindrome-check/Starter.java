/*
 * Palindrome Sentence Check
 *
 * Input:
 *   line 1: the sentence, line (it can have
 *           spaces, commas and other signs)
 * Output:
 *   YES if line reads the same both ways when
 *   you ignore case and every character
 *   that is not a letter or digit,
 *   otherwise NO (no letters or digits at
 *   all counts as YES)
 *
 * Limits: line has up to 10^5 characters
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
    static boolean solve(String line) {
        // your code here

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine();   // the whole line, spaces included

        System.out.println(solve(line) ? "YES" : "NO");
    }
}
