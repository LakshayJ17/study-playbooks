import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int W = sc.nextInt();
        int[] wt = new int[n];
        long[] val = new long[n];
        for (int i = 0; i < n; i++) wt[i] = sc.nextInt();
        for (int i = 0; i < n; i++) val[i] = sc.nextLong();

        long[] dp = new long[W + 1];   // dp[w] = best value with capacity w, using items seen so far
        for (int i = 0; i < n; i++) {
            // go DOWN so dp[w - wt[i]] still means "without item i" (each item once)
            for (int w = W; w >= wt[i]; w--) {
                long take = dp[w - wt[i]] + val[i];
                if (take > dp[w]) dp[w] = take;
            }
        }
        System.out.println(dp[W]);
    }
}
