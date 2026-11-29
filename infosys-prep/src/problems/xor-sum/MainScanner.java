import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    static final int BITS = 31;   // numbers are at most 10^9 < 2^30
    static int n;
    static long[] cnt = new long[BITS];

    // XorSum(x) computed bit by bit
    static long value(long x) {
        long total = 0;
        for (int b = 0; b < BITS; b++) {
            if (((x >> b) & 1) == 1) total += (n - cnt[b]) << b;  // numbers without the bit light up
            else total += cnt[b] << b;                              // numbers with the bit light up
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        long k = sc.nextLong();

        // cnt[b] = how many numbers have bit b switched on
        for (int i = 0; i < n; i++) {
            long v = sc.nextLong();
            for (int b = 0; b < BITS; b++) if (((v >> b) & 1) == 1) cnt[b]++;
        }

        // best pattern if there were no limit
        long free = 0;
        for (int b = 0; b < BITS; b++) if (n - cnt[b] > cnt[b]) free |= 1L << b;

        long best = value(k);                          // candidate: x = K
        for (int b = 0; b < BITS; b++) {
            if (((k >> b) & 1) == 1) {
                long high = (k >> (b + 1)) << (b + 1); // K's bits above b, bit b becomes 0
                long low = free & ((1L << b) - 1);     // free choice below b
                best = Math.max(best, value(high | low));
            }
        }
        System.out.println(best);
    }
}
