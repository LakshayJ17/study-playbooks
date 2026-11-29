import java.util.*;

public class Main {
    // Another way: walk the bits from the top, keeping the best sum for x still equal to k ("tight") and for x already below k ("loose").
    static final int BITS = 31;   // numbers are at most 10^9 < 2^30

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();

        // cnt[b] = how many numbers have bit b switched on
        long[] cnt = new long[BITS];
        for (int i = 0; i < n; i++) {
            long v = sc.nextLong();
            for (int b = 0; b < BITS; b++) if (((v >> b) & 1) == 1) cnt[b]++;
        }

        // tight = best sum so far while x still equals k on the bits done, loose = x is already below k (-1: no such x yet)
        long tight = 0, loose = -1;
        for (int b = BITS - 1; b >= 0; b--) {
            long gain0 = cnt[b] << b;              // x has 0 at bit b: the numbers with a 1 light up
            long gain1 = (n - cnt[b]) << b;        // x has 1 at bit b: the numbers with a 0 light up
            long newLoose = -1;
            if (loose >= 0) newLoose = loose + Math.max(gain0, gain1);   // already below k: any bit is allowed
            if (((k >> b) & 1) == 1) {
                newLoose = Math.max(newLoose, tight + gain0);            // k has 1, x puts 0: x falls below k
                tight += gain1;                                          // x copies k's 1
            } else {
                tight += gain0;                                          // k has 0: x must put 0 too
            }
            loose = newLoose;
        }
        long best = Math.max(tight, loose);
        System.out.println(best);
    }
}
