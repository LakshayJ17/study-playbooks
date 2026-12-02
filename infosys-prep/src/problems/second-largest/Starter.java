/*
 * Second Largest Distinct Number
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n numbers a[0] .. a[n-1]
 * Output:
 *   the biggest value that is smaller than
 *   the largest, or -1 if there is none
 *
 * Limits: 1 <= n <= 10^5,
 *         1 <= a[i] <= 10^9
 *
 * Sample input:
 *   6
 *   10 35 1 12 35 1
 * Sample output:
 *   12
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, int[] a) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        System.out.println(solve(n, a));
    }
}
