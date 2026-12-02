/*
 * Move Zeroes to the End
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n numbers a[0] .. a[n-1]
 * Output:
 *   the array with every 0 moved to the end
 *   (the others keep their order), on one
 *   line, separated by spaces
 *
 * Limits: n <= 10^5, |a[i]| <= 10^9
 *
 * Sample input:
 *   7
 *   0 1 0 3 12 0 5
 * Sample output:
 *   1 3 12 5 0 0 0
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the changed array.
    static int[] solve(int n, int[] a) {
        // your code here

        return new int[0];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextInt();
        }

        int[] ans = solve(n, a);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < ans.length; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb);
    }
}
