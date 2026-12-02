/*
 * Minimum Speed to Finish in Time
 *
 * Input:
 *   line 1: n H   (n chapters, H hours)
 *   line 2: n numbers pages[0] .. pages[n-1]
 * Output:
 *   the smallest speed k (pages per hour)
 *   that finishes every chapter within H
 *   hours (each hour she reads from one
 *   chapter only)
 *
 * Limits: n <= 10^5, H <= 10^9 (and H >= n),
 *         pages[i] <= 10^9
 *
 * Sample input:
 *   4 8
 *   11 6 15 4
 * Sample output:
 *   6
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Hour totals can pass the int limit, so
    // work in long.
    static long solve(int n, long H, long[] pages) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long H = sc.nextLong();
        long[] pages = new long[n];
        for (int i = 0; i < n; i++) {
            pages[i] = sc.nextLong();
        }

        System.out.println(solve(n, H, pages));
    }
}
