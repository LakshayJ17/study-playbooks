import java.io.*;
import java.util.*;

public class Main {
    static final int BITS = 31;   // every number is at most 10^9, which fits in 30 bits
    static int n;                 // how many numbers
    static long[] ones = new long[BITS];   // ones[bit] = how many numbers have this bit switched on

    // (x ^ numbers[0]) + (x ^ numbers[1]) + ..., worked out one bit column at a time
    static long xorSum(long x) {
        long total = 0;
        for (int bit = 0; bit < BITS; bit++) {
            if (((x >> bit) & 1) == 1) total += (n - ones[bit]) << bit;  // x has a 1: numbers with a 0 here give 2^bit each
            else total += ones[bit] << bit;                              // x has a 0: numbers with a 1 here give 2^bit each
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); n = (int) in.nval;
        in.nextToken(); long limit = (long) in.nval;   // x may be anything from 0 to limit
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            numbers[i] = (long) in.nval;
        }

        for (long number : numbers) {
            for (int bit = 0; bit < BITS; bit++) if (((number >> bit) & 1) == 1) ones[bit]++;
        }

        // ideal = the best x if there were no limit: in each column, take the side that gives more
        long ideal = 0;
        for (int bit = 0; bit < BITS; bit++) if (n - ones[bit] > ones[bit]) ideal |= 1L << bit;

        long best = xorSum(limit);                          // candidate: x = limit itself
        for (int bit = 0; bit < BITS; bit++) {
            if (((limit >> bit) & 1) == 1) {
                long high = (limit >> (bit + 1)) << (bit + 1); // limit's bits above `bit`; this bit becomes 0
                long low = ideal & ((1L << bit) - 1);          // below `bit`, any choice is allowed: take ideal's bits
                best = Math.max(best, xorSum(high | low));
            }
        }
        System.out.println(best);
    }
}
