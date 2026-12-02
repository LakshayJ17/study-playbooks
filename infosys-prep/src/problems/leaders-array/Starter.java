/*
 * Leaders in an Array
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: the n numbers
 * Output:
 *   the leaders, left to right, on one line,
 *   separated by spaces (a leader is bigger
 *   than every number to its right)
 *
 * Limits: 1 <= n <= 10^5, numbers can be
 *         negative
 *
 * Sample input:
 *   6
 *   16 17 4 3 5 2
 * Sample output:
 *   17 5 2
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the leaders, left to right.
    static List<Integer> solve(int n, int[] numbers) {
        // your code here

        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        List<Integer> leaders = solve(n, numbers);
        StringBuilder out = new StringBuilder();
        for (int leader : leaders) {
            if (out.length() > 0) out.append(' ');
            out.append(leader);
        }
        System.out.println(out);
    }
}
