import java.util.*;

public class Main {
    // Another way: first find where the drop is (the smallest number) with one binary search, then do a plain binary search in the run that can hold the target.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) { a[i] = sc.nextLong(); }

        // search 1: start = index of the smallest number (the first number after the drop)
        int lo = 0, hi = n - 1;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] > a[hi]) lo = mid + 1;   // the numbers go down after mid, so the drop is to the right
            else hi = mid;                      // a[mid..hi] is sorted, so the smallest is at mid or to its left
        }
        int start = lo;

        // the two sorted runs are a[start..n-1] and a[0..start-1]; pick the one that can hold the target
        if (a[start] <= target && target <= a[n - 1]) { lo = start; hi = n - 1; }
        else { lo = 0; hi = start - 1; }

        // search 2: plain binary search in that run
        int ans = -1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] == target) { ans = mid; break; }
            if (a[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        System.out.println(ans);
    }
}
