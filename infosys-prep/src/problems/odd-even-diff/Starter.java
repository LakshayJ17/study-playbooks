/*
 * Odd vs Even Index Difference
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: the n numbers
 * Output:
 *   (sum at even positions 0, 2, 4, ...)
 *   minus (sum at odd positions 1, 3, ...)
 *
 * Limits: n <= 10^5, |number| <= 10^9
 *
 * Sample input:
 *   5
 *   1 2 3 4 5
 * Sample output:
 *   3
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The sums can pass the int limit, so it
    // returns a long.
    static long solve(int n, long[] numbers) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        System.out.println(solve(n, numbers));
    }
}
