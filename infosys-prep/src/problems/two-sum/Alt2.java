import java.util.*;

public class Main {
    // Another way: sort, then walk two pointers inward from both ends, counting runs of equal numbers.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        Arrays.sort(a);   // small numbers on the left, big ones on the right

        long pairs = 0;   // can reach about 5 * 10^9, too big for int
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            long total = a[lo] + a[hi];
            if (total < k) {
                lo++;                              // too small: only a bigger left card can help
            } else if (total > k) {
                hi--;                              // too big: only a smaller right card can help
            } else if (a[lo] == a[hi]) {
                long m = hi - lo + 1;              // every card from lo to hi shows the same number (k / 2)
                pairs += m * (m - 1) / 2;          // any two of these m cards make a pair
                break;
            } else {
                // count the run of equal numbers at each end: every left copy pairs with every right copy
                int leftRun = 1;
                while (a[lo + leftRun] == a[lo]) leftRun++;
                int rightRun = 1;
                while (a[hi - rightRun] == a[hi]) rightRun++;
                pairs += (long) leftRun * rightRun;
                lo += leftRun;
                hi -= rightRun;
            }
        }
        System.out.println(pairs);
    }
}
