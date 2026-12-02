/*
 * Maximum XOR with at most N/2 Elements
 *
 * Input:
 *   line 1: n   (n = how many numbers, even)
 *   line 2: the n numbers
 * Output:
 *   the largest XOR of the numbers you pick:
 *   at least 1 and at most n / 2 of them
 *
 * Limits: n <= 120,
 *         1 <= each number <= 10^6
 *
 * Sample input:
 *   4
 *   1 2 4 7
 * Sample output:
 *   7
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
