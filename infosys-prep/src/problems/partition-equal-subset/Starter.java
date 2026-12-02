/*
 * Partition Equal Subset Sum
 *
 * Input:
 *   line 1: n   (n = how many numbers)
 *   line 2: the n numbers
 * Output:
 *   Yes if the numbers can be split into
 *   two groups with the same sum (each
 *   number in exactly one group),
 *   otherwise No
 *
 * Limits: 1 <= n <= 200, each number 1 to 100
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
    static boolean solve(int n, int[] numbers) {
        // your code here

        return false;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        System.out.println(solve(n, numbers) ? "Yes" : "No");
    }
}
