/*
 * Leaders in an Array
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n numbers a[0] .. a[n-1]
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
    static List<Integer> solve(int n, int[] a) {
        // your code here

        return new ArrayList<>();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        List<Integer> leaders = solve(n, a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < leaders.size(); i++) {
            if (i > 0) sb.append(' ');
            sb.append(leaders.get(i));
        }
        System.out.println(sb);
    }
}
