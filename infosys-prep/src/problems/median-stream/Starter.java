/*
 * Median of a Stream
 *
 * Input:
 *   line 1: n   (how many numbers arrive)
 *   line 2: the n numbers a[0] .. a[n-1],
 *           in arrival order
 * Output:
 *   after each number, the median so far,
 *   with one decimal (5.0, 7.5), all on one
 *   line, separated by spaces
 *
 * Limits: n <= 10^5, |a[i]| <= 10^9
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
    // with one decimal. Adding two numbers
    // near 10^9 passes the int limit, so add
    // them as long.
    static double[] solve(int n, int[] a) {
        // your code here

        return new double[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        double[] medians = solve(n, a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < medians.length; i++) {
            if (i > 0) sb.append(' ');
            // Locale.US: always a dot, never a comma
            sb.append(String.format(Locale.US, "%.1f", medians[i]));
        }
        System.out.println(sb);
    }
}
