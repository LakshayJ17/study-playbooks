/*
 * Minimum Jumps to the End
 *
 * Input:
 *   line 1: n   (number of places)
 *   line 2: n numbers a[0] .. a[n-1]
 *           (from place i you may jump
 *           1 to a[i] places forward)
 * Output:
 *   the fewest jumps from place 0 to
 *   place n-1, or -1 if you cannot
 *   (0 when n = 1)
 *
 * Limits: 1 <= n <= 10^5,
 *         0 <= a[i] <= 10^5
 *
 * Sample input:
 *   7
 *   2 3 1 1 2 0 1
 * Sample output:
 *   3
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
