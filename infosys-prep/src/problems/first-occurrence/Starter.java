/*
 * First Occurrence in a Sorted Array
 *
 * Input:
 *   line 1: n target   (n numbers, the
 *           value to find)
 *   line 2: n numbers a[0] .. a[n-1],
 *           sorted from small to big
 * Output:
 *   the index (from 0) of the first copy
 *   of target, or -1 if it is missing
 *
 * Limits: 1 <= n <= 10^6,
 *         numbers from -10^9 to 10^9
 *
 * Sample input:
 *   7 2
 *   1 2 2 2 3 4 5
 * Sample output:
 *   1
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, long target, long[] a) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        System.out.println(solve(n, target, a));
    }
}
