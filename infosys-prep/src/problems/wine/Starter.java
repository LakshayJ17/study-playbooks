/*
 * Wine Bottle Transport
 *
 * Input:
 *   line 1: n   (n = how many houses in a line)
 *   line 2: the n orders, one per house
 *     order > 0: the house buys that many bottles
 *     order < 0: the house sells that many bottles
 *     (the numbers add up to 0)
 * Output:
 *   the least total work, where carrying one
 *   bottle to the next-door house costs 1
 *
 * Limits: n <= 10^5, -1000 <= each order <= 1000
 *
 * Sample input:
 *   5
 *   5 -4 1 -3 1
 * Sample output:
 *   9
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The work can pass the int limit, so it is a long.
    static long solve(int n, long[] orders) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] orders = new long[n];
        for (int i = 0; i < n; i++) {
            orders[i] = sc.nextLong();
        }

        System.out.println(solve(n, orders));
    }
}
