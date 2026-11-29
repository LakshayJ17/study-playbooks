import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int amount = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) { coins[i] = sc.nextInt(); }

        int INF = amount + 1;            // more coins than could ever be needed
        int[] dp = new int[amount + 1];  // dp[x] = fewest coins to make exactly x
        Arrays.fill(dp, INF);
        dp[0] = 0;                       // zero coins make zero

        for (int x = 1; x <= amount; x++) {
            for (int c : coins) {
                // if the last coin is c, we first had to make x - c
                if (c <= x && dp[x - c] + 1 < dp[x]) {
                    dp[x] = dp[x - c] + 1;
                }
            }
        }
        System.out.println(dp[amount] != INF ? dp[amount] : -1);
    }
}
