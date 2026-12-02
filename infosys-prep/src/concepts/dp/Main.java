import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;     // how many houses
        long[] money = new long[n];                // money[i] = the money in house i
        for (int i = 0; i < n; i++) {
            in.nextToken();
            money[i] = (long) in.nval;
        }

        if (n == 0) {                          // no houses, nothing to take
            System.out.println(0);
            return;
        }

        // best[i] = the most money we can take from houses 0..i, never robbing two neighbours
        long[] best = new long[n];
        best[0] = money[0];                                   // base: one house, rob it
        if (n > 1) best[1] = Math.max(money[0], money[1]);    // base: two neighbours, rob the richer one

        for (int i = 2; i < n; i++) {
            long skip = best[i - 1];                          // leave house i: keep the best from houses 0..i-1
            long rob = best[i - 2] + money[i];                // rob house i: house i-1 must stay untouched
            best[i] = Math.max(skip, rob);
        }
        System.out.println(best[n - 1]);                      // the answer uses all the houses
    }
}
