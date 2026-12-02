/*
 * Repeated vs Non-Repeated Counts
 *
 * Input:
 *   line 1: n   (n = how many numbers)
 *   line 2: the n numbers
 * Output:
 *   two counts on one line:
 *   how many different values appear 2+ times,
 *   how many values appear exactly once
 *
 * Limits: n <= 10^5,
 *         each number -10^9 to 10^9
 *
 * Sample input:
 *   6
 *   1 2 2 3 3 3
 * Sample output:
 *   2 1
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the two counts as {repeated, once}.
    static int[] solve(int n, long[] numbers) {
        // your code here

        return new int[]{0, 0};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        int[] counts = solve(n, numbers);
        System.out.println(counts[0] + " " + counts[1]);
    }
}
