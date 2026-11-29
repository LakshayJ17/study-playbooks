import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    static final long MOD = 1000000007L;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        // dp[i] = number of ways to reach step i
        // (n + 2 cells, so that dp[2] exists even when n = 1)
        long[] dp = new long[n + 2];
        dp[1] = 1;         // step 1: only "1"
        dp[2] = 2;         // step 2: "1+1" or "2"

        for (int i = 3; i <= n; i++) {
            // the last move was 1 step (from step i - 1) or 2 steps (from step i - 2)
            dp[i] = (dp[i - 1] + dp[i - 2]) % MOD;
        }

        System.out.println(dp[n]);
    }
}
