/*
 * Count Subarrays with Sum K
 *
 * Input:
 *   line 1: n target   (n = how many days)
 *   line 2: the n profits, one per day
 *           (losses are negative)
 * Output:
 *   how many stretches of consecutive days
 *   add up to exactly target
 *
 * Limits: n <= 10^5,
 *         -10^9 <= profit <= 10^9,
 *         |target| <= 10^14
 *
 * Sample input:
 *   6 3
 *   3 4 -7 3 1 2
 * Sample output:
 *   5
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The count can pass the int limit, so it is a long.
    static long solve(int n, long target, long[] profits) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();   // target can be 10^14
        long[] profits = new long[n];
        for (int i = 0; i < n; i++) {
            profits[i] = sc.nextLong();
        }

        System.out.println(solve(n, target, profits));
    }
}
