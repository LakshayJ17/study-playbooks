/*
 * Majority Element
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: the n numbers
 * Output:
 *   the value that appears more than n / 2
 *   times, or -1 if no value does
 *
 * Limits: 1 <= n <= 10^5, each number
 *         from 0 to 10^9
 *
 * Sample input:
 *   7
 *   3 1 3 2 3 3 1
 * Sample output:
 *   3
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
