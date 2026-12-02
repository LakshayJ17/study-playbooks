/*
 * Find the Missing Number
 *
 * Input:
 *   line 1: n
 *   line 2: the n - 1 numbers left,
 *           a[0] .. a[n-2]
 *           (this line is empty when n = 1)
 * Output:
 *   the one number from 1 to n that is
 *   missing
 *
 * Limits: n <= 10^5; the numbers are all
 *         different and between 1 and n
 *
 * Sample input:
 *   6
 *   3 1 6 2 5
 * Sample output:
 *   4
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Sums here can pass the int limit, so it
    // returns a long.
    static long solve(int n, int[] a) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n - 1];
        for (int i = 0; i < n - 1; i++) {
            a[i] = sc.nextInt();
        }

        System.out.println(solve(n, a));
    }
}
