// Brute force: try every buy day with every later sell day
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many days
        long[] prices = new long[n];           // the price on each day, in day order
        for (int i = 0; i < n; i++) {
            prices[i] = sc.nextLong();
        }

        long best = 0;                        // not trading at all gives profit 0
        for (int i = 0; i < n; i++)           // i = position of the buy day
            for (int j = i + 1; j < n; j++)   // j = position of a later sell day
                best = Math.max(best, prices[j] - prices[i]);

        System.out.println(best);
    }
}
