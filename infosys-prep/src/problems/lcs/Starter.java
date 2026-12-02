/*
 * Longest Common Subsequence
 *
 * Input:
 *   the strings first and second, on one
 *   line (first second) or on two lines
 * Output:
 *   the length of the longest
 *   subsequence of both strings
 *
 * Limits: plan for strings up to about
 *         1000 characters
 *
 * Sample input:
 *   ABCBDAB BDCAB
 * Sample output:
 *   4
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(String first, String second) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // next() reads one word, so this works on
        // one line or on two lines
        String first = sc.next();
        String second = sc.next();

        System.out.println(solve(first, second));
    }
}
