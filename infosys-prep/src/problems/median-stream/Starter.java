/*
 * Median of a Stream
 *
 * Input:
 *   line 1: n   (how many numbers arrive)
 *   line 2: the n numbers,
 *           in arrival order
 * Output:
 *   after each number, the median so far,
 *   with one decimal (5.0, 7.5), all on one
 *   line, separated by spaces
 *
 * Limits: n <= 10^5, |number| <= 10^9
 *
 * Sample input:
 *   6
 *   5 10 1 3 8 2
 * Sample output:
 *   5.0 7.5 5.0 4.0 5.0 4.0
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the n medians; main prints each
    // with one decimal. Two numbers near 10^9
    // add up close to the int limit, so add
    // them as long to be safe.
    static double[] solve(int n, int[] numbers) {
        // your code here

        return new double[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        double[] medians = solve(n, numbers);
        StringBuilder printed = new StringBuilder();
        for (double median : medians) {
            if (printed.length() > 0) printed.append(' ');
            // Locale.US: always a dot, never a comma
            printed.append(String.format(Locale.US, "%.1f", median));
        }
        System.out.println(printed);
    }
}
