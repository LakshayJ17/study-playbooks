/*
 * Network Delay Time
 *
 * Input:
 *   line 1: n m source
 *     (n computers 1..n, m cables, and the
 *      signal starts at source at time 0)
 *   next m lines: sender receiver delay
 *     (a one-way cable sender -> receiver,
 *      takes delay time)
 * Output:
 *   the time the last computer gets the
 *   signal, or -1 if some computer never
 *   gets it
 *
 * Limits: n <= 10^5, m <= 2 * 10^5,
 *         1 <= delay <= 10^6
 *
 * Sample input:
 *   5 7 1
 *   1 2 4
 *   1 3 1
 *   3 2 2
 *   2 4 1
 *   3 4 5
 *   4 5 3
 *   3 5 9
 * Sample output:
 *   7
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Times can add up past the int limit, so
    // it returns a long.
    static long solve(int n, int m, int source, int[][] cables) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        int source = sc.nextInt();
        int[][] cables = new int[m][3];
        for (int i = 0; i < m; i++) {
            cables[i][0] = sc.nextInt();   // sender
            cables[i][1] = sc.nextInt();   // receiver
            cables[i][2] = sc.nextInt();   // delay
        }

        System.out.println(solve(n, m, source, cables));
    }
}
