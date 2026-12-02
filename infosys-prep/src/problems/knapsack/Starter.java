/*
 * 0/1 Knapsack
 *
 * Input:
 *   line 1: n capacity   (n items, the
 *           bag holds at most capacity kg)
 *   line 2: the n weights
 *   line 3: the n values
 * Output:
 *   the largest total value that fits,
 *   taking each item once or not at all
 *
 * Limits: plan for n * capacity up to 10^7,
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
    static long solve(int n, int capacity, int[] weights, long[] values) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int capacity = sc.nextInt();
        int[] weights = new int[n];
        long[] values = new long[n];
        for (int i = 0; i < n; i++) {
            weights[i] = sc.nextInt();
        }
        for (int i = 0; i < n; i++) {
            values[i] = sc.nextLong();
        }

        System.out.println(solve(n, capacity, weights, values));
    }
}
