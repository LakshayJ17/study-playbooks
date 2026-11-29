import java.util.*;

public class Main {
    // Another way: binary search for the boundary, the first index whose value is >= target, then check it.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        // find the first index whose value is >= target (the "lower bound");
        // hi = n stands for "after the last number"
        int lo = 0, hi = n;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;    // same as (lo+hi)/2 but cannot overflow
            if (a[mid] < target) {
                lo = mid + 1;                // a[mid] is too small, so the boundary is to the right
            } else {
                hi = mid;                    // a[mid] >= target: mid itself may be the first one
            }
        }
        // lo == hi is the boundary; it is the answer only if the target really sits there
        System.out.println(lo < n && a[lo] == target ? lo : -1);
    }
}
