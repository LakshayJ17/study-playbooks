/*
 * Shortest Round Trip (TSP)
 *
 * Input:
 *   line 1: n   (n = how many cities)
 *   next n lines: n costs each
 *     row i is cost[i][0] .. cost[i][n-1]
 *     cost[i][j] = travel from city i to j
 * Output:
 *   the cheapest total cost to start at
 *   city 0, visit every city exactly once
 *   and come back to city 0
 *
 * Limits: 1 <= n <= 15, 0 <= cost <= 10^9
 *         cost[i][j] may differ from cost[j][i]
 *
 * Sample input:
 *   4
 *   0 2 9 10
 *   2 0 6 4
 *   9 6 0 3
 *   10 4 3 0
 * Sample output:
 *   18
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The cost can pass the int limit, so it is a long.
    static long solve(int n, long[][] cost) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[][] cost = new long[n][n];
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                cost[i][j] = sc.nextLong();
            }
        }

        System.out.println(solve(n, cost));
    }
}
