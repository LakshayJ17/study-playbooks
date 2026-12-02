/*
 * Heroes vs Villains
 *
 * Input:
 *   line 1: n m health
 *           (n villains, m heroes, each
 *           hero starts with this health)
 *   line 2: n numbers villains[0] ..
 *           villains[n-1]   (their health)
 * Output:
 *   the fewest villains to remove from the
 *   front so that the heroes, fighting in
 *   order, kill every villain
 *
 * Limits: n, m up to 2 * 10^5,
 *         health up to 10^9
 *
 * Sample input:
 *   4 4 3
 *   3 1 3 3
 * Sample output:
 *   0
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // m * health can reach 2 * 10^14, past the int
    // limit, so the healths are long.
    static int solve(int n, long m, long health, long[] villains) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long m = sc.nextLong();
        long health = sc.nextLong();
        long[] villains = new long[n];
        for (int i = 0; i < n; i++) {
            villains[i] = sc.nextLong();
        }

        System.out.println(solve(n, m, health, villains));
    }
}
