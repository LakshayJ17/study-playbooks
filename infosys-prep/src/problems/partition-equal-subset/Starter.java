/*
 * Partition Equal Subset Sum
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n numbers a[0] .. a[n-1]
 * Output:
 *   Yes if the numbers can be split into
 *   two groups with the same sum (each
 *   number in exactly one group),
 *   otherwise No
 *
 * Limits: 1 <= n <= 200, 1 <= a[i] <= 100
 *
 * Sample input:
 *   5
 *   3 1 4 2 2
 * Sample output:
 *   Yes
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return true for Yes, false for No.
    static boolean solve(int n, int[] a) {
        // your code here

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        System.out.println(solve(n, a) ? "Yes" : "No");
    }
}
