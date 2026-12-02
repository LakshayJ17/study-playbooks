import java.util.*;

public class Main {
    // Another way: prefix sums, then binary search for the fewest removals whose leftover villains fit in m * health.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many villains
        long m = sc.nextLong();                // how many heroes
        long health = sc.nextLong();           // each hero's health
        long[] villains = new long[n];
        for (int i = 0; i < n; i++) villains[i] = sc.nextLong();

        // total health of all heroes together (can reach 2 * 10^14, so long)
        long heroTotal = m * health;

        // prefix[i] = total health of the first i villains (the ones that go when we remove i)
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + villains[i];

        // "i removals are enough" is no, no, ..., yes, yes: removing more never hurts.
        // Binary search for the first i that is enough (i = n, remove everyone, always is).
        int low = 0, high = n;
        while (low < high) {
            int mid = (low + high) / 2;
            if (prefix[n] - prefix[mid] <= heroTotal) high = mid;   // the villains left after mid removals fit
            else low = mid + 1;
        }
        System.out.println(low);
    }
}
