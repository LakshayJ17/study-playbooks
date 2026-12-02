/*
 * Decode Ways
 *
 * Input:
 *   line 1: the digit string
 * Output:
 *   how many letter messages the digits
 *   can come from (A = 1, ..., Z = 26),
 *   modulo 10^9 + 7; 0 if it cannot be
 *   read (like "0" or "100")
 *
 * Limits: 1 to 10^5 digits
 *
 * Sample input:
 *   1226
 * Sample output:
 *   5
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Adding two values near 10^9 passes the int
    // limit, so work in long.
    static long solve(String digits) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String digits = sc.next();

        System.out.println(solve(digits));
    }
}
