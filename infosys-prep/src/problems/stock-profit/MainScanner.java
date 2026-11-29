import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) { price[i] = sc.nextLong(); }

        long minPrice = price[0];   // cheapest price seen so far: the best day to have bought
        long best = 0;              // not trading at all gives profit 0
        for (int i = 1; i < n; i++) {
            long p = price[i];   // p = today's price, from day 2 onwards
            // sell today, having bought on the cheapest earlier day
            best = Math.max(best, p - minPrice);
            // today may become the cheapest day to buy for a later sale
            minPrice = Math.min(minPrice, p);
        }
        System.out.println(best);
    }
}
