import java.io.*;
import java.util.*;

public class Main {
    // one chapter at a time: a chapter of p pages takes p / k hours, rounded up
    static long hoursNeeded(long[] pages, long k) {
        long total = 0;              // can reach 10^5 x 10^9, so it must be long
        for (long p : pages) {
            total += (p + k - 1) / k;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); long H = (long) in.nval;
        long[] pages = new long[n];
        long biggest = 0;
        for (int i = 0; i < n; i++) {
            in.nextToken(); pages[i] = (long) in.nval;
            biggest = Math.max(biggest, pages[i]);
        }

        long lo = 1, hi = biggest;   // speed = biggest always works: 1 hour per chapter
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (hoursNeeded(pages, mid) <= H) {
                ans = mid;           // mid is fast enough; try a slower speed
                hi = mid - 1;
            } else {
                lo = mid + 1;        // too slow; every slower speed fails too
            }
        }
        System.out.println(ans);
    }
}
