/*
 * Best Day to Buy and Sell
 *
 * Input:
 *   line 1: n   (n = how many days)
 *   line 2: the n prices, one for each day,
 *           in day order
 * Output:
 *   the largest profit from buying once and
 *   selling on a later day (sell - buy),
 *   or 0 if no trade makes money
 *
 * Limits: 1 <= n <= 10^5,
 *         1 <= price <= 10^9
 *
 * Sample input:
 *   6
 *   6 2 9 5 1 4
 * Sample output:
 *   7
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static long solve(int n, long[] prices) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] prices = new long[n];
        for (int i = 0; i < n; i++) {
            prices[i] = sc.nextLong();
        }

        System.out.println(solve(n, prices));
    }
}
