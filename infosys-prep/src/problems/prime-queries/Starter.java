/*
 * Primes in a Range
 *
 * Input:
 *   line 1: queryCount   (how many queries)
 *   next lines: low high (one query per line)
 * Output:
 *   for each query, how many primes lie
 *   from low to high (both included), one
 *   answer per line, in query order
 *
 * Limits: up to 10^5 queries,
 *         1 <= low <= high <= 10^6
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
    static int[] solve(int queryCount, int[][] queries) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int queryCount = sc.nextInt();
        int[][] queries = new int[queryCount][2];
        for (int i = 0; i < queryCount; i++) {
            queries[i][0] = sc.nextInt();   // low
            queries[i][1] = sc.nextInt();   // high
        }

        int[] answers = solve(queryCount, queries);
        for (int answer : answers) {
            System.out.println(answer);
        }
    }
}
