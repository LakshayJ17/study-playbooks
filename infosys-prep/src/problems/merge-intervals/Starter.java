/*
 * Merge Overlapping Intervals
 *
 * Input:
 *   line 1: n   (how many bookings)
 *   next n lines: s e   (start, end)
 * Output:
 *   the busy blocks after joining bookings
 *   that overlap or touch, sorted by start,
 *   one per line as: start end
 *
 * Limits: n <= 10^5, 0 <= s <= e <= 10^9
 *
 * Sample input:
 *   7
 *   8 10
 *   1 3
 *   2 6
 *   15 18
 *   10 12
 *   4 5
 *   17 20
 * Sample output:
 *   1 6
 *   8 12
 *   15 20
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the blocks, each as {start, end}.
    static List<int[]> solve(int n, int[][] intervals) {
        // your code here

        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] intervals = new int[n][2];
        for (int i = 0; i < n; i++) {
            intervals[i][0] = sc.nextInt();   // start
            intervals[i][1] = sc.nextInt();   // end
        }

        List<int[]> merged = solve(n, intervals);
        for (int[] m : merged) {
            System.out.println(m[0] + " " + m[1]);
        }
    }
}
