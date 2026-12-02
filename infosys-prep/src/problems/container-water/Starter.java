/*
 * Container With Most Water
 *
 * Input:
 *   line 1: n   (n = how many poles)
 *   line 2: the n pole heights
 * Output:
 *   the most water two poles i < j hold:
 *   min(heights[i], heights[j]) * (j - i)
 *
 * Limits: 2 <= n <= 10^5,
 *         0 <= each height <= 10^9
 *
 * Sample input:
 *   8
 *   2 7 3 6 4 8 1 5
 * Sample output:
 *   30
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The water can reach 10^9 * 10^5, past the
    // int limit, so it is a long.
    static long solve(int n, long[] heights) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] heights = new long[n];
        for (int i = 0; i < n; i++) {
            heights[i] = sc.nextLong();
        }

        System.out.println(solve(n, heights));
    }
}
