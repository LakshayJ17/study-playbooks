/*
 * Sort 0s, 1s and 2s (Dutch National Flag)
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n numbers, each 0, 1 or 2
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
    static int[] solve(int n, int[] a) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        int[] ans = solve(n, a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < ans.length; i++) {
            if (i > 0) out.append(' ');
            out.append(ans[i]);
        }
        System.out.println(out);
    }
}
