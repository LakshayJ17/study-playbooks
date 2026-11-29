import java.util.*;

public class Main {
    // Another way: keep the full 2D table dp[i][w] (first i items, capacity w) instead of one row.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int W = sc.nextInt();
        int[] wt = new int[n];
        long[] val = new long[n];
        for (int i = 0; i < n; i++) wt[i] = sc.nextInt();
        for (int i = 0; i < n; i++) val[i] = sc.nextLong();

        // dp[i][w] = best value using only the first i items, with capacity w
        long[][] dp = new long[n + 1][W + 1];   // row 0 (no items yet) stays all 0
        for (int i = 1; i <= n; i++) {
            for (int w = 0; w <= W; w++) {
                dp[i][w] = dp[i - 1][w];                              // leave item i (its weight is wt[i - 1])
                if (wt[i - 1] <= w) {
                    long take = dp[i - 1][w - wt[i - 1]] + val[i - 1];   // take it: the rest of the room comes from the row above
                    if (take > dp[i][w]) dp[i][w] = take;
                }
            }
        }
        System.out.println(dp[n][W]);
    }
}
