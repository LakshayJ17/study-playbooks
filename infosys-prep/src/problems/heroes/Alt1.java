import java.util.*;

public class Main {
    // Another way: prefix sums, then binary search for the fewest removals r whose leftover villains fit in m * h.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long m = sc.nextLong();
        long h = sc.nextLong();
        long[] villains = new long[n];
        for (int i = 0; i < n; i++) villains[i] = sc.nextLong();

        // total health of all heroes together (can reach 2 * 10^14, so long)
        long heroTotal = m * h;

        // prefix[r] = total health of the first r villains (the ones that go when we remove r)
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + villains[i];

        // "r removals are enough" is false, false, ..., true, true: removing more never hurts.
        // binary search for the first r that is enough (r = n, remove everyone, always is)
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (prefix[n] - prefix[mid] <= heroTotal) hi = mid;   // villains left after mid removals fit
            else lo = mid + 1;
        }
        System.out.println(lo);
    }
}
