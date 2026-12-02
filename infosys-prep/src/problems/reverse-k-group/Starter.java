/*
 * Reverse a Linked List in Groups of k
 *
 * Input:
 *   line 1: n k   (n values, group size k)
 *   line 2: n values a[0] .. a[n-1]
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
    static int[] solve(int n, int k, int[] a) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        int[] ans = solve(n, k, a);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < ans.length; i++) {
            if (i > 0) out.append(' ');
            out.append(ans[i]);
        }
        System.out.println(out);
    }
}
