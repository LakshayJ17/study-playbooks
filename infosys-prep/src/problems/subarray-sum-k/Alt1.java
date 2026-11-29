import java.util.*;

public class Main {
    // Another way: sort the running totals (with their day numbers), then count matching earlier totals by binary search.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long[] prefix = new long[n + 1];    // prefix[d] = total of days 1..d; prefix[0] = 0 stands for "before day 1"
        for (int d = 1; d <= n; d++) prefix[d] = prefix[d - 1] + a[d - 1];

        // sort the (total, day) pairs: equal totals sit together, in day order
        long[][] pairs = new long[n + 1][];
        for (int d = 0; d <= n; d++) pairs[d] = new long[] { prefix[d], d };
        Arrays.sort(pairs, (p, q) -> p[0] != q[0] ? Long.compare(p[0], q[0]) : Long.compare(p[1], q[1]));

        long count = 0;    // can reach about 5 * 10^9, too big for int
        for (int d = 1; d <= n; d++) {
            long need = prefix[d] - k;      // a stretch ending on day d starts right after a day whose total is need
            // the pairs (need, e) with e < d sit between these two positions
            count += firstAtLeast(pairs, need, d) - firstAtLeast(pairs, need, -1);
        }
        System.out.println(count);
    }

    // first position in pairs whose pair is >= (value, day)
    static int firstAtLeast(long[][] pairs, long value, long day) {
        int lo = 0, hi = pairs.length;
        while (lo < hi) {
            int mid = (lo + hi) >>> 1;
            long[] p = pairs[mid];
            if (p[0] < value || (p[0] == value && p[1] < day)) lo = mid + 1; else hi = mid;
        }
        return lo;
    }
}
