// Brute force: try every x from 0 to k and add up x ^ v for every number v
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long best = 0;
        for (long x = 0; x <= k; x++) {       // every allowed x
            long total = 0;                   // can reach about 10^14, so long
            for (long v : a) total += x ^ v;  // XorSum(x), one number at a time
            best = Math.max(best, total);
        }

        System.out.println(best);
    }
}
