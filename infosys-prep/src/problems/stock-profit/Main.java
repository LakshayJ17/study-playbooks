import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[] price = new long[n];
        for (int i = 0; i < n; i++) { in.nextToken(); price[i] = (long) in.nval; }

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
