/*
 * Maximum Xor-Sum
 *
 * Input:
 *   line 1: n k   (n numbers, limit k)
 *   line 2: n numbers a[0] .. a[n-1]
 * Output:
 *   the largest XorSum(x) for 0 <= x <= k,
 *   where XorSum(x) = (x ^ a[0]) + ...
 *                     + (x ^ a[n-1])
 *
 * Limits: n <= 10^5,
 *         k, a[i] <= 10^9
 *
 * Sample input:
 *   1 0
 *   989898
 * Sample output:
 *   989898
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The sum can pass the int limit, so it is a long.
    static long solve(int n, long k, long[] a) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        System.out.println(solve(n, k, a));
    }
}
