/*
 * Product of Array Except Self
 *
 * Input:
 *   line 1: n   (n = how many numbers)
 *   line 2: the n numbers
 * Output:
 *   for each position i, the product of all
 *   the other numbers (no division), on
 *   one line, separated by spaces
 *
 * Limits: 2 <= n <= 10^5, each number -30 to 30;
 *         every answer fits in a long
 *
 * Sample input:
 *   4
 *   2 3 4 5
 * Sample output:
 *   60 40 30 24
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Products can pass the int limit, so the
    // answers are long.
    static long[] solve(int n, int[] numbers) {
        // your code here

        return new long[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        long[] answer = solve(n, numbers);
        StringBuilder output = new StringBuilder();
        for (int i = 0; i < answer.length; i++) {
            if (i > 0) output.append(' ');
            output.append(answer[i]);
        }
        System.out.println(output);
    }
}
