import java.util.*;

public class Main {
    // Another way: sort, then for each a[i] count copies of need = k - a[i] to its right with binary search.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        Arrays.sort(a);   // equal values now sit side by side

        long pairs = 0;   // can reach about 5 * 10^9, too big for int
        for (int i = 0; i < n; i++) {
            long need = k - a[i];
            // copies of need in a[i+1 .. n-1] = (first index > need) - (first index >= need)
            pairs += firstAbove(a, i + 1, need) - firstAtLeast(a, i + 1, need);
        }
        System.out.println(pairs);
    }

    static int firstAtLeast(long[] a, int lo, long x) {   // smallest index >= lo with a[index] >= x
        int hi = a.length;
        while (lo < hi) { int mid = (lo + hi) >>> 1; if (a[mid] < x) lo = mid + 1; else hi = mid; }
        return lo;
    }

    static int firstAbove(long[] a, int lo, long x) {     // smallest index >= lo with a[index] > x
        int hi = a.length;
        while (lo < hi) { int mid = (lo + hi) >>> 1; if (a[mid] <= x) lo = mid + 1; else hi = mid; }
        return lo;
    }
}
