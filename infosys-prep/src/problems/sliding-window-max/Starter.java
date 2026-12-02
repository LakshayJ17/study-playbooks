/*
 * Sliding Window Maximum
 *
 * Input:
 *   line 1: n k   (n numbers, window size k)
 *   line 2: n numbers a[0] .. a[n-1]
 * Output:
 *   the biggest number in each window of k
 *   neighbours, from left to right:
 *   n - k + 1 numbers on one line
 *
 * Limits: 1 <= k <= n <= 10^5,
 *         -10^9 <= a[i] <= 10^9
 *
 * Sample input:
 *   8 3
 *   4 2 12 3 8 7 1 9
 * Sample output:
 *   12 12 12 8 8 9
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the n - k + 1 window maximums.
    static int[] solve(int n, int k, int[] a) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        int[] ans = solve(n, k, a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < ans.length; i++) {
            if (i > 0) out.append(' ');
            out.append(ans[i]);
        }
        System.out.println(out);
    }
}
