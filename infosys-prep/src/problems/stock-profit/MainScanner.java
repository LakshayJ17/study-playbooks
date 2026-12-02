import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many days
        long[] prices = new long[n];           // the price on each day, in day order
        for (int i = 0; i < n; i++) {
            prices[i] = sc.nextLong();
        }

        long cheapest = prices[0];   // the cheapest price seen so far: the best day to have bought
        long best = 0;               // the best profit so far; not trading at all gives profit 0
        for (long price : prices) {  // price = today's price
            // sell today, having bought on the cheapest earlier day
            best = Math.max(best, price - cheapest);
            // today may become the cheapest day to buy for a later sale
            cheapest = Math.min(cheapest, price);
        }
        System.out.println(best);
    }
}
