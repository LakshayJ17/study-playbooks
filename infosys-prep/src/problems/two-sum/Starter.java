/*
 * Pairs with a Target Sum
 *
 * Input:
 *   line 1: n k   (n cards, target k)
 *   line 2: n numbers a[0] .. a[n-1]
 * Output:
 *   how many pairs i < j have
 *   a[i] + a[j] = k
 *
 * Limits: n <= 10^5, a[i] <= 10^9,
 *         k <= 2 * 10^9
 *
 * Sample input:
 *   6 10
 *   4 6 5 5 6 3
 * Sample output:
 *   3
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
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        System.out.println(solve(n, k, a));
    }
}
