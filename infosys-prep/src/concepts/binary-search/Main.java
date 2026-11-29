import java.io.*;
import java.util.*;

public class Main {
    // First index i with a[i] >= x, or a.length if there is none.
    static int lowerBound(long[] a, long x) {
        int lo = 0, hi = a.length - 1, ans = a.length;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            if (a[mid] >= x) { ans = mid; hi = mid - 1; }  // could be the answer; look left
            else lo = mid + 1;                             // too small; go right
        }
        return ans;
    }

    // Largest v with v * v <= m: binary search on the answer.
    static long intSqrt(long m) {
        long lo = 0, hi = Math.min(m, 1000000000L), ans = 0;  // sqrt(10^18) = 10^9, so the answer is never bigger
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (mid * mid <= m) { ans = mid; lo = mid + 1; } // "yes": try bigger
            else hi = mid - 1;                               // "no": too big
        }
        return ans;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());

        int n = Integer.parseInt(st.nextToken());
        long x = Long.parseLong(st.nextToken());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        long m = Long.parseLong(st.nextToken());   // can be up to 10^18, so parse as long

        System.out.println(lowerBound(a, x));
        System.out.println(intSqrt(m));
    }
}
