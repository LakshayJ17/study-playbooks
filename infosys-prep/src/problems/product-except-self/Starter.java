/*
 * Product of Array Except Self
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n numbers a[0] .. a[n-1]
 * Output:
 *   for each place i, the product of all
 *   the other numbers (no division), on
 *   one line, separated by spaces
 *
 * Limits: 2 <= n <= 10^5, -30 <= a[i] <= 30;
 *         every answer fits in a long
 *
 * Sample input:
 *   4
 *   2 3 4 5
 * Sample output:
 *   60 40 30 24
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Products can pass the int limit, so the
    // answers are long.
    static long[] solve(int n, int[] a) {
        // your code here

        return new long[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        long[] ans = solve(n, a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < ans.length; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb);
    }
}
