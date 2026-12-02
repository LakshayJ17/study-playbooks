/*
 * Minimum Jumps to the End
 *
 * Input:
 *   line 1: n   (how many positions)
 *   line 2: n numbers maxJump[0] ..
 *           maxJump[n-1] (from position i
 *           you may jump 1 to maxJump[i]
 *           positions forward)
 * Output:
 *   the fewest jumps from position 0 to
 *   position n-1, or -1 if you cannot
 *   (0 when n = 1)
 *
 * Limits: 1 <= n <= 10^5,
 *         0 <= maxJump[i] <= 10^5
 *
 * Sample input:
 *   7
 *   2 3 1 1 2 0 1
 * Sample output:
 *   3
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, int[] maxJump) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] maxJump = new int[n];
        for (int i = 0; i < n; i++) {
            maxJump[i] = sc.nextInt();
        }

        System.out.println(solve(n, maxJump));
    }
}
