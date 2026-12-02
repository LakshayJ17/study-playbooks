/*
 * Primes in a Range
 *
 * Input:
 *   line 1: q   (how many queries)
 *   next q lines: l r
 * Output:
 *   for each query, how many primes lie
 *   from l to r (both included), one
 *   answer per line, in query order
 *
 * Limits: q <= 10^5, 1 <= l <= r <= 10^6
 *
 * Sample input:
 *   4
 *   1 10
 *   6 20
 *   14 16
 *   13 13
 * Sample output:
 *   4
 *   5
 *   0
 *   1
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return one answer per query, in order.
    static int[] solve(int q, int[][] queries) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        int[][] queries = new int[q][2];
        for (int i = 0; i < q; i++) {
            queries[i][0] = sc.nextInt();   // l
            queries[i][1] = sc.nextInt();   // r
        }

        int[] ans = solve(q, queries);
        for (int x : ans) {
            System.out.println(x);
        }
    }
}
