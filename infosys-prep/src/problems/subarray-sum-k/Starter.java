/*
 * Count Subarrays with Sum K
 *
 * Input:
 *   line 1: n k   (n days, target k)
 *   line 2: n numbers a[0] .. a[n-1]
 *           (losses are negative)
 * Output:
 *   how many stretches of consecutive days
 *   add up to exactly k
 *
 * Limits: n <= 10^5,
 *         -10^9 <= a[i] <= 10^9,
 *         |k| <= 10^14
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
    static long solve(int n, long k, long[] a) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();   // k can be 10^14
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        System.out.println(solve(n, k, a));
    }
}
