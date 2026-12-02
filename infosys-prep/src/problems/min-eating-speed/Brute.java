// Brute force: try speeds 1, 2, 3, ... until the hours fit in H.
import java.util.*;

public class Main {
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
        for (int i = 0; i < n; i++) pages[i] = sc.nextLong();

        long k = 1;
        while (hoursNeeded(pages, k) > H) k++;   // try speeds 1, 2, 3, ... until one fits
        System.out.println(k);
    }
}
