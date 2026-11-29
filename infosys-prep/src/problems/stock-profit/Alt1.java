import java.util.*;

public class Main {
    // Another way: Kadane on the daily price changes; the best block of changes is the best trade.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) { price[i] = sc.nextLong(); }

        long best = 0;   // not trading at all gives profit 0
        long cur = 0;    // best profit of a trade that sells today (the best block of changes ending today)
        for (int i = 1; i < n; i++) {
            long change = price[i] - price[i - 1];   // what holding the crate from yesterday to today earns
            cur = Math.max(change, cur + change);    // buy yesterday (start fresh), or keep the earlier buy
            best = Math.max(best, cur);
        }
        System.out.println(best);
    }
}
