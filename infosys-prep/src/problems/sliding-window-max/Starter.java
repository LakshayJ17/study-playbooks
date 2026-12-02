/*
 * Sliding Window Maximum
 *
 * Input:
 *   line 1: n width   (n = how many numbers,
 *                  width = the window size)
 *   line 2: the n numbers
 * Output:
 *   the biggest number in each window of width
 *   neighbours, from left to right:
 *   n - width + 1 numbers on one line
 *
 * Limits: 1 <= width <= n <= 10^5,
 *         each number -10^9 to 10^9
 *
 * Sample input:
 *   8 3
 *   4 2 12 3 8 7 1 9
 * Sample output:
 *   12 12 12 8 8 9
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the n - width + 1 window maximums.
    static int[] solve(int n, int width, int[] numbers) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int width = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int[] answers = solve(n, width, numbers);
        StringBuilder output = new StringBuilder();
        for (int i = 0; i < answers.length; i++) {
            if (i > 0) output.append(' ');
            output.append(answers[i]);
        }
        System.out.println(output);
    }
}
