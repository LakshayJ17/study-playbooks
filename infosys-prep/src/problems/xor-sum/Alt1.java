import java.util.*;

public class Main {
    // Another way: walk the bits from the top, keeping the best sum for x still equal to limit ("equal") and for x already below it ("below").
    static final int BITS = 31;   // every number is at most 10^9, which fits in 30 bits

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        long limit = sc.nextLong();            // x may be anything from 0 to limit
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        // ones[bit] = how many numbers have this bit switched on
        long[] ones = new long[BITS];
        for (long number : numbers) {
            for (int bit = 0; bit < BITS; bit++) if (((number >> bit) & 1) == 1) ones[bit]++;
        }

        // equal = best sum so far while x still copies limit on the bits done
        // below = best sum so far once x is already smaller than limit (-1: no such x yet)
        long equal = 0, below = -1;
        for (int bit = BITS - 1; bit >= 0; bit--) {
            long gainZero = ones[bit] << bit;          // x has 0 at this bit: the numbers with a 1 give 2^bit each
            long gainOne = (n - ones[bit]) << bit;     // x has 1 at this bit: the numbers with a 0 give 2^bit each
            long newBelow = -1;
            if (below >= 0) newBelow = below + Math.max(gainZero, gainOne);   // already below limit: any bit is allowed
            if (((limit >> bit) & 1) == 1) {
                newBelow = Math.max(newBelow, equal + gainZero);              // limit has 1, x puts 0: x falls below limit
                equal += gainOne;                                             // x copies limit's 1
            } else {
                equal += gainZero;                                            // limit has 0: x must put 0 too
            }
            below = newBelow;
        }
        long best = Math.max(equal, below);
        System.out.println(best);
    }
}
