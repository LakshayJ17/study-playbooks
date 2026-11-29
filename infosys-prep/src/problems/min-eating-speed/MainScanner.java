import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).

    // one chapter at a time: a chapter of p pages takes p / k hours, rounded up
    static long hoursNeeded(long[] pages, long k) {
        long total = 0;              // can reach 10^5 x 10^9, so it must be long
        for (long p : pages) {
            total += (p + k - 1) / k;
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long H = sc.nextLong();
        long[] pages = new long[n];
        long biggest = 0;
        for (int i = 0; i < n; i++) {
            pages[i] = sc.nextLong();
            biggest = Math.max(biggest, pages[i]);
        }

        long lo = 1, hi = biggest;   // speed = biggest always works: 1 hour per chapter
        long ans = hi;
        while (lo <= hi) {
            long mid = lo + (hi - lo) / 2;
            if (hoursNeeded(pages, mid) <= H) {
                ans = mid;           // mid is fast enough; try a slower speed
                hi = mid - 1;
            } else {
                lo = mid + 1;        // too slow; every slower speed fails too
            }
        }
        System.out.println(ans);
    }
}
