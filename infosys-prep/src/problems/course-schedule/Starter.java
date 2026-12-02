/*
 * Course Schedule
 *
 * Input:
 *   line 1: n m   (n = how many courses,
 *           numbered 0 .. n-1;
 *           m = how many pairs)
 *   next m lines: before after
 *           (finish 'before' first)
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
    // pairs[i][0] = before, pairs[i][1] = after.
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
        for (int pair = 0; pair < m; pair++) {
            pairs[pair][0] = sc.nextInt();   // before
            pairs[pair][1] = sc.nextInt();   // after
        }

        List<Integer> order = solve(n, m, pairs);
        if (order.isEmpty()) {
            System.out.println("No");
        } else {
            System.out.println("Yes");
            StringBuilder line = new StringBuilder();
            for (int course : order) line.append(course).append(' ');
            System.out.println(line.toString().trim());
        }
    }
}
