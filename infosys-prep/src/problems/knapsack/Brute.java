// Brute force: try all 2^n subsets of items and keep the best one that fits in the bag.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many items
        int capacity = sc.nextInt();
        int[] weights = new int[n];
        long[] values = new long[n];
        for (int i = 0; i < n; i++) weights[i] = sc.nextInt();
        for (int i = 0; i < n; i++) values[i] = sc.nextLong();

        long answer = 0;
        for (int mask = 0; mask < (1 << n); mask++) {   // each mask is one subset: bit i = 1 means "take item i"
            long totalWeight = 0;
            long totalValue = 0;
            for (int i = 0; i < n; i++) {
                if (((mask >> i) & 1) == 1) {           // is item i in this subset?
                    totalWeight += weights[i];
                    totalValue += values[i];
                }
            }
            if (totalWeight <= capacity) answer = Math.max(answer, totalValue);   // the subset fits in the bag
        }
        System.out.println(answer);
    }
}
