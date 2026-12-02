import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); long k = (long) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (long) in.nval;
        }

        // prefix total -> how many times we have seen it so far.
        // The 0 stands for "before day 1": it lets a block start at the very first day.
        HashMap<Long, Integer> seen = new HashMap<>();
        seen.put(0L, 1);
        long prefix = 0;   // total of all days up to and including today (can reach 10^14)
        long count = 0;    // can reach about 5 * 10^9, too big for int
        for (int i = 0; i < n; i++) {
            long x = a[i];
            prefix += x;
            // a block that ends today has total k exactly when an earlier prefix was prefix - k
            count += seen.getOrDefault(prefix - k, 0);
            seen.put(prefix, seen.getOrDefault(prefix, 0) + 1);   // store today's prefix for later days
        }
        System.out.println(count);
    }
}
