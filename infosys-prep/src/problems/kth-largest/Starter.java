/*
 * K-th Largest Element
 *
 * Input:
 *   line 1: n k   (n numbers; find the
 *           k-th biggest)
 *   line 2: the n numbers
 * Output:
 *   the k-th biggest number (from
 *   biggest to smallest, counting from
 *   1; repeats count separately)
 *
 * Limits: 1 <= k <= n <= 10^5
 *
 * Sample input:
 *   6 2
 *   3 2 1 5 6 4
 * Sample output:
 *   5
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, int k, int[] numbers) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        System.out.println(solve(n, k, numbers));
    }
}
