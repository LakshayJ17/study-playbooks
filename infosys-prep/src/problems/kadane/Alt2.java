import java.util.*;

public class Main {
    // Another way: divide and conquer. The best block is in the left half, in the right half, or crosses the middle.
    static long[] a;

    static long solve(int lo, int hi) {   // best total of a block inside a[lo..hi]
        if (lo == hi) return a[lo];
        int mid = (lo + hi) / 2;

        // best block that crosses the middle: best part ending at mid + best part starting at mid + 1
        long s = 0, left = a[mid];
        for (int i = mid; i >= lo; i--) { s += a[i]; left = Math.max(left, s); }
        s = 0;
        long right = a[mid + 1];
        for (int i = mid + 1; i <= hi; i++) { s += a[i]; right = Math.max(right, s); }

        // the best block lies wholly in the left half, wholly in the right half, or crosses the middle
        return Math.max(Math.max(solve(lo, mid), solve(mid + 1, hi)), left + right);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        System.out.println(solve(0, n - 1));
    }
}
