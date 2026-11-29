import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] money = new long[n];
        for (int i = 0; i < n; i++) { money[i] = sc.nextLong(); }

        if (n == 0) { System.out.println(0); return; }

        // dp[i] = the most money we can take from houses 0..i
        long[] dp = new long[n];
        dp[0] = money[0];                                   // base: one house, rob it
        if (n > 1) dp[1] = Math.max(money[0], money[1]);    // base: two neighbours, rob the richer one

        for (int i = 2; i < n; i++) {
            long skip = dp[i - 1];                          // leave house i: keep the best so far
            long rob = dp[i - 2] + money[i];                // rob house i, so house i-1 stays untouched
            dp[i] = Math.max(skip, rob);
        }
        System.out.println(dp[n - 1]);                      // answer: best over all houses
    }
}
