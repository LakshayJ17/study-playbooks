/*
 * Minimum Coins
 *
 * Input:
 *   line 1: n amount   (n = how many coin
 *           values, then the amount to make)
 *   line 2: n coin values
 * Output:
 *   the fewest coins that add up to
 *   exactly amount (each coin can be used
 *   any number of times), or -1
 *
 * Limits: 1 <= n <= 100,
 *         0 <= amount <= 10^4,
 *         every coin >= 1
 *
 * Sample input:
 *   4 11
 *   1 5 6 9
 * Sample output:
 *   2
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, int amount, int[] coins) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) {
            coins[i] = sc.nextInt();
        }

        System.out.println(solve(n, amount, coins));
    }
}
