/*
 * Sort 0s, 1s and 2s (Dutch National Flag)
 *
 * Input:
 *   line 1: n   (n = how many numbers)
 *   line 2: the n numbers, each 0, 1 or 2
 * Output:
 *   the numbers sorted (all 0s, then 1s,
 *   then 2s) on one line
 *
 * Limits: 1 <= n <= 10^5
 *   one pass, no library sort, no second list
 *
 * Sample input:
 *   7
 *   1 2 0 2 1 0 1
 * Sample output:
 *   0 0 1 1 1 2 2
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the sorted numbers.
    static int[] solve(int n, int[] numbers) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int[] result = solve(n, numbers);
        StringBuilder output = new StringBuilder();
        for (int i = 0; i < result.length; i++) {
            if (i > 0) output.append(' ');
            output.append(result[i]);
        }
        System.out.println(output);
    }
}
