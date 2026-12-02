/*
 * Maximum XOR with at most N/2 Elements
 *
 * Input:
 *   line 1: n   (how many numbers, even)
 *   line 2: n numbers a[0] .. a[n-1]
 * Output:
 *   the largest XOR of the numbers you pick:
 *   at least 1 and at most n / 2 of them
 *
 * Limits: n <= 120,
 *         1 <= a[i] <= 10^6
 *
 * Sample input:
 *   2
 *   1 2
 * Sample output:
 *   2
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
