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
        int ans = -1;                    // stays -1 if the target never shows up
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;  // same as (lo+hi)/2 but cannot overflow
            if (a[mid] == target) {
                ans = mid;               // found one, but an earlier one may exist
                hi = mid - 1;            // so keep searching the left half
            } else if (a[mid] < target) {
                lo = mid + 1;            // target is to the right
            } else {
                hi = mid - 1;            // target is to the left
            }
        }
        System.out.println(ans);
    }
}
