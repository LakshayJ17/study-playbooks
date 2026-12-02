// Brute force: try all 2^n subsets of items and keep the best one that fits in the bag.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int W = sc.nextInt();
        int[] wt = new int[n];
        long[] val = new long[n];
        for (int i = 0; i < n; i++) wt[i] = sc.nextInt();
        for (int i = 0; i < n; i++) val[i] = sc.nextLong();

        long best = 0;
        for (int mask = 0; mask < (1 << n); mask++) {   // each mask is one subset: bit i = 1 means "take item i"
            long weight = 0;
            long value = 0;
            for (int i = 0; i < n; i++) {
                if (((mask >> i) & 1) == 1) {           // is item i in this subset?
                    weight += wt[i];
                    value += val[i];
                }
            }
            if (weight <= W) best = Math.max(best, value);   // the subset fits in the bag
        }
        System.out.println(best);
    }
}
