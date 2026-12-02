/*
 * Wine Bottle Transport
 *
 * Input:
 *   line 1: n   (houses in a line)
 *   line 2: n numbers a[0] .. a[n-1]
 *     a[i] > 0: house i buys a[i] bottles
 *     a[i] < 0: house i sells -a[i] bottles
 *     (the numbers add up to 0)
 * Output:
 *   the least total work, where carrying one
 *   bottle to the next-door house costs 1
 *
 * Limits: n <= 10^5, |a[i]| <= 1000
 *
 * Sample input:
 *   5
 *   5 -4 1 -3 1
 * Sample output:
 *   9
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The work can pass the int limit, so it is a long.
    static long solve(int n, long[] a) {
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
