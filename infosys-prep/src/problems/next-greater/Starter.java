/*
 * Next Greater Element
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n numbers a[0] .. a[n-1]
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
    static long[] solve(int n, long[] a) {
        // your code here

        return new long[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        long[] ans = solve(n, a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < ans.length; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb);
    }
}
