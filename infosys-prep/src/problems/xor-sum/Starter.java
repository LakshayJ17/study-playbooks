/*
 * Maximum Xor-Sum
 *
 * Input:
 *   line 1: n limit   (n = how many numbers)
 *   line 2: the n numbers
 * Output:
 *   the largest XorSum(x) for 0 <= x <= limit,
 *   where XorSum(x) = (x ^ first number)
 *                     + ... + (x ^ last number)
 *
 * Limits: n <= 10^5,
 *         limit, each number <= 10^9
 *
 * Sample input:
 *   3 7
 *   1 6 3
 * Sample output:
 *   14
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The sum can pass the int limit, so it is a long.
    static long solve(int n, long limit, long[] numbers) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long limit = sc.nextLong();
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        System.out.println(solve(n, limit, numbers));
    }
}
