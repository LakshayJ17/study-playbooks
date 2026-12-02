/*
 * Reverse a Linked List in Groups of k
 *
 * Input:
 *   line 1: n k   (n = how many values, k = the group size)
 *   line 2: the n values
 *   (put them in a linked list yourself)
 * Output:
 *   the list after reversing every full
 *   group of k, values separated by spaces
 *   (a last group shorter than k stays)
 *
 * Limits: 1 <= k <= n <= 10^5,
 *         -10^9 <= value <= 10^9
 *
 * Sample input:
 *   8 3
 *   1 2 3 4 5 6 7 8
 * Sample output:
 *   3 2 1 6 5 4 7 8
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the values in their final order.
    static int[] solve(int n, int k, int[] values) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) {
            values[i] = sc.nextInt();
        }

        int[] result = solve(n, k, values);
        StringBuilder output = new StringBuilder();
        for (int i = 0; i < result.length; i++) {
            if (i > 0) output.append(' ');
            output.append(result[i]);
        }
        System.out.println(output);
    }
}
