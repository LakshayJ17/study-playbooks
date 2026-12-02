/*
 * Make the Array a Mountain
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: the n numbers
 * Output:
 *   the fewest changes that make the row a
 *   mountain: rising by exactly 1 from both
 *   ends to the middle, like 3 4 5 4 3 or
 *   2 3 3 2 (a change puts any value at
 *   one position)
 *
 * Limits: n <= 10^5
 *
 * Sample input:
 *   5
 *   1 2 3 4 5
 * Sample output:
 *   2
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
