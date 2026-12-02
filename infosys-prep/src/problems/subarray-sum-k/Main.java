import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;           // how many days
        in.nextToken(); long target = (long) in.nval;    // can be 10^14, so long
        long[] profits = new long[n];                     // the profit of each day (a loss is negative)
        for (int i = 0; i < n; i++) {
            in.nextToken();
            profits[i] = (long) in.nval;
        }

        // seen: running total -> how many times it has appeared so far.
        // The 0 stands for "before day 1": it lets a stretch start on the very first day.
        HashMap<Long, Integer> seen = new HashMap<>();
        seen.put(0L, 1);
        long total = 0;    // total of all days up to and including today (can reach 10^14)
        long count = 0;    // stretches found so far; can reach about 5 * 10^9, too big for int
        for (long profit : profits) {
            total += profit;
            // a stretch ending today adds up to target exactly when the total just before it was total - target
            long before = total - target;
            count += seen.getOrDefault(before, 0);
            seen.put(total, seen.getOrDefault(total, 0) + 1);   // only now store today's total, for later days
        }
        System.out.println(count);
    }
}
