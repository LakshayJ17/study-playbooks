/*
 * Course Schedule
 *
 * Input:
 *   line 1: n m   (n courses 0 .. n-1,
 *           m pairs)
 *   next m lines: u v   (finish u
 *           before v)
 * Output:
 *   Yes, then the order on the next line
 *   (in rounds: first every course that
 *   needs nothing, then the next ready
 *   ones, smaller numbers first in a
 *   round), or No if it is impossible
 *
 * Limits: n <= 10^4, m <= 5 * 10^4,
 *         a pair may repeat
 *
 * Sample input:
 *   6 6
 *   2 0
 *   2 1
 *   0 3
 *   4 3
 *   1 5
 *   3 5
 * Sample output:
 *   Yes
 *   2 4 0 1 3 5
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // pairs[e][0] = u, pairs[e][1] = v.
    // Return the order, or an empty list if the
    // courses cannot all be finished.
    static List<Integer> solve(int n, int m, int[][] pairs) {
        // your code here

        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        int[][] pairs = new int[m][2];
        for (int e = 0; e < m; e++) {
            pairs[e][0] = sc.nextInt();
            pairs[e][1] = sc.nextInt();
        }

        List<Integer> order = solve(n, m, pairs);
        if (order.isEmpty()) {
            System.out.println("No");
        } else {
            System.out.println("Yes");
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < order.size(); i++) {
                if (i > 0) sb.append(" ");
                sb.append(order.get(i));
            }
            System.out.println(sb);
        }
    }
}
