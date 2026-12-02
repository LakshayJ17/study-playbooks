/*
 * Largest Rectangle in a Histogram
 *
 * Input:
 *   line 1: n   (number of bars)
 *   line 2: n heights h[0] .. h[n-1]
 * Output:
 *   the largest area of a rectangle that
 *   fits inside the bars (each bar is
 *   1 wide)
 *
 * Limits: 1 <= n <= 10^5,
 *         0 <= h[i] <= 10^9
 *
 * Sample input:
 *   6
 *   2 4 3 5 1 3
 * Sample output:
 *   9
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The area can reach 10^14, past the int
    // limit, so it is a long.
    static long solve(int n, long[] h) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) {
            h[i] = sc.nextLong();
        }

        System.out.println(solve(n, h));
    }
}
