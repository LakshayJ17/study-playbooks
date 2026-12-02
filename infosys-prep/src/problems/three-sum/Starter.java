/*
 * Three Numbers That Add Up to Zero
 *
 * Input:
 *   line 1: n   (how many numbers)
 *   line 2: n numbers a[0] .. a[n-1]
 * Output:
 *   line 1: how many triplets of three
 *           different places add up to 0
 *           (the same three values count once)
 *   then one triplet per line: x y z
 *   with x <= y <= z, smallest triplet first
 *
 * Limits: 3 <= n <= 3000,
 *         |a[i]| <= 10^5
 *
 * Sample input:
 *   7
 *   0 -2 1 -1 2 -2 3
 * Sample output:
 *   3
 *   -2 -1 3
 *   -2 0 2
 *   -1 0 1
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Return the triplets {x, y, z} in print order.
    static List<int[]> solve(int n, int[] a) {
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

        List<int[]> ans = solve(n, a);
        StringBuilder out = new StringBuilder();
        out.append(ans.size()).append('\n');
        for (int[] t : ans) {
            out.append(t[0]).append(' ');
            out.append(t[1]).append(' ');
            out.append(t[2]).append('\n');
        }
        System.out.print(out);
    }
}
