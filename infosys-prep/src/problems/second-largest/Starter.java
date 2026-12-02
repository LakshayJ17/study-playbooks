/*
 * Second Largest Distinct Number
 *
 * Input:
 *   line 1: n   (n = how many numbers)
 *   line 2: the n numbers
 * Output:
 *   the biggest value that is smaller than
 *   the largest, or -1 if there is none
 *
 * Limits: 1 <= n <= 10^5,
 *         each number 1 to 10^9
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
    static int solve(int n, int[] numbers) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        System.out.println(solve(n, numbers));
    }
}
