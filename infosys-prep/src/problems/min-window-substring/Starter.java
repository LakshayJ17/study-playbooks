/*
 * Minimum Window Substring
 *
 * Input:
 *   line 1: text   (the long text)
 *   line 2: target (the letters to cover)
 *   (English letters; A and a are different)
 * Output:
 *   the shortest piece of text (neighbouring
 *   letters) that holds every letter
 *   of target, repeats included; on a tie the
 *   first one; -1 if no piece works
 *
 * Limits: text and target have up to 10^5
 *         letters each
 *
 * Sample input:
 *   AXBYCAZB
 *   ABC
 * Sample output:
 *   BYCA
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the piece, or "-1" if none works.
    static String solve(String text, String target) {
        // your code here

        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.next();
        String target = sc.next();

        System.out.println(solve(text, target));
    }
}
