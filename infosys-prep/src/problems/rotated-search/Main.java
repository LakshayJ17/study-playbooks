import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); long target = (long) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) { in.nextToken(); a[i] = (long) in.nval; }

        int lo = 0, hi = n - 1;
        int ans = -1;                      // stays -1 if the target is not in the list
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;  // same as (lo+hi)/2 but cannot overflow
            if (a[mid] == target) {
                ans = mid;
                break;
            }
            if (a[lo] <= a[mid]) {
                // the left half a[lo..mid] has no drop, so it is sorted
                if (a[lo] <= target && target < a[mid]) {
                    hi = mid - 1;          // target sits inside the sorted left half
                } else {
                    lo = mid + 1;          // target cannot be there, so search the right half
                }
            } else {
                // the drop is in the left half, so the right half a[mid..hi] is sorted
                if (a[mid] < target && target <= a[hi]) {
                    lo = mid + 1;          // target sits inside the sorted right half
                } else {
                    hi = mid - 1;          // target cannot be there, so search the left half
                }
            }
        }
        System.out.println(ans);
    }
}
