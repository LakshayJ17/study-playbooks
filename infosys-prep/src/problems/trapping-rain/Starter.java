/*
 * Trapping Rain Water
 *
 * Input:
 *   line 1: n   (n = how many walls)
 *   line 2: the n wall heights, left to right
 *           (each wall is 1 unit wide)
 * Output:
 *   the total units of rain water trapped
 *   between the walls
 *
 * Limits: n <= 10^5,
 *         0 <= each height <= 10^9
 *
 * Sample input:
 *   12
 *   0 1 0 2 1 0 1 3 2 1 2 1
 * Sample output:
 *   6
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The water can pass the int limit, so it is a long.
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
