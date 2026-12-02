/*
 * Search in a Rotated Sorted Array
 *
 * Input:
 *   line 1: n target   (n = how many numbers)
 *   line 2: the n numbers, all different
 *           (a sorted list, cut and rotated)
 * Output:
 *   the position of target (counting from 0),
 *   or -1 if it is not in the list
 *
 * Limits: 1 <= n <= 10^5,
 *         each number -10^9 to 10^9
 *
 * Sample input:
 *   8 9
 *   15 18 22 29 3 7 9 12
 * Sample output:
 *   6
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, long target, long[] numbers) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        System.out.println(solve(n, target, numbers));
    }
}
