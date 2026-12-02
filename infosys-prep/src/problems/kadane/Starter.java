/*
 * Maximum Subarray Sum
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: the n numbers
 * Output:
 *   the largest total of a block of
 *   neighbours (at least one number)
 *
 * Limits: 1 <= n <= 10^5,
 *         -10^9 <= each number <= 10^9
 *
 * Sample input:
 *   9
 *   -2 1 -3 4 -1 2 1 -5 4
 * Sample output:
 *   6
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The total can reach 10^14, past the int
    // limit, so it is a long.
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
