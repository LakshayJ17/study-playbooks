/*
 * 0/1 Knapsack
 *
 * Input:
 *   line 1: n W   (n items, the bag
 *           holds at most W kg)
 *   line 2: n weights wt[0] .. wt[n-1]
 *   line 3: n values val[0] .. val[n-1]
 * Output:
 *   the largest total value that fits,
 *   taking each item once or not at all
 *
 * Limits: plan for n * W up to 10^7,
 *         values up to 10^9
 *
 * Sample input:
 *   3 4
 *   4 5 1
 *   1 2 3
 * Sample output:
 *   3
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Values up to 10^9 add past the int limit,
    // so the values and the answer are long.
    static long solve(int n, int W, int[] wt, long[] val) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int W = sc.nextInt();
        int[] wt = new int[n];
        long[] val = new long[n];
        for (int i = 0; i < n; i++) {
            wt[i] = sc.nextInt();
        }
        for (int i = 0; i < n; i++) {
            val[i] = sc.nextLong();
        }

        System.out.println(solve(n, W, wt, val));
    }
}
