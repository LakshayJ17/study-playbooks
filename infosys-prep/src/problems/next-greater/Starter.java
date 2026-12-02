/*
 * Next Greater Element
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: the n numbers
 * Output:
 *   for each number, the first strictly
 *   bigger number to its right (-1 if
 *   none), all on one line, separated by
 *   spaces
 *
 * Limits: n <= 10^5
 *
 * Sample input:
 *   3
 *   1 3 2
 * Sample output:
 *   3 -1 -1
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the n answers.
    static long[] solve(int n, long[] numbers) {
        // your code here

        return new long[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        long[] answer = solve(n, numbers);
        StringBuilder output = new StringBuilder();
        for (long value : answer) {
            if (output.length() > 0) output.append(' ');
            output.append(value);
        }
        System.out.println(output);
    }
}
