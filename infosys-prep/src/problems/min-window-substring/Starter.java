/*
 * Minimum Window Substring
 *
 * Input:
 *   line 1: the text s
 *   line 2: the text t
 *   (English letters; A and a are different)
 * Output:
 *   the shortest piece of s (neighbouring
 *   characters) that holds every character
 *   of t, repeats included; on a tie the
 *   first one; -1 if no piece works
 *
 * Limits: s and t have up to 10^5 letters each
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
    static String solve(String s, String t) {
        // your code here

        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();

        System.out.println(solve(s, t));
    }
}
