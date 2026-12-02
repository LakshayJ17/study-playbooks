/*
 * LIS with a Bitwise Condition
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n numbers a[0] .. a[n-1], all >= 0
 * Output:
 *   the length of the longest subsequence
 *   that is strictly increasing and where
 *   every two neighbours x then y have
 *   (x & y) * 2 < (x | y)
 *
 * Limits: n <= 10^5, 0 <= a[i] <= 10^9
 *
 * Sample input:
 *   5
 *   15 6 5 12 1
 * Sample output:
 *   2
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, long[] a) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        System.out.println(solve(n, a));
    }
}
