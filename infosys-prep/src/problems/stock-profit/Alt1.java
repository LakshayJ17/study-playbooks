import java.util.*;

public class Main {
    // Another way: Kadane on the daily price changes; the best block of changes is the best trade.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many days
        long[] prices = new long[n];           // the price on each day, in day order
        for (int i = 0; i < n; i++) {
            prices[i] = sc.nextLong();
        }

        long best = 0;        // the best profit so far; not trading at all gives profit 0
        long sellToday = 0;   // the best profit of a trade that sells today (best block of changes ending today)
        for (int i = 1; i < n; i++) {
            long change = prices[i] - prices[i - 1];            // what holding the crate from yesterday to today earns
            sellToday = Math.max(change, sellToday + change);   // buy yesterday (start fresh), or keep the earlier buy
            best = Math.max(best, sellToday);
        }
        System.out.println(best);
    }
}
