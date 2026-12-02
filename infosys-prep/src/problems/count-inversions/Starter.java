/*
 * Count Inversions
 *
 * Input:
 *   line 1: n   (n = how many numbers)
 *   line 2: the n numbers
 * Output:
 *   how many pairs i < j have
 *   numbers[i] > numbers[j]
 *
 * Limits: 1 <= n <= 10^5,
 *         1 <= each number <= 10^9
 *
 * Sample input:
 *   5
 *   5 3 2 4 1
 * Sample output:
 *   8
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The count can reach about 5 * 10^9, past
    // the int limit, so it is a long.
    static long solve(int n, int[] numbers) {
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
