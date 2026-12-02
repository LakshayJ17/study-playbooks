// Brute force: start a chain at every position and try every valid next neighbour, with nothing saved.
import java.util.*;

public class Main {
    static int n;
    static long[] a;

    // y may come right after x: strictly bigger, and the bitwise rule holds
    static boolean canFollow(long x, long y) {
        return x < y && (x & y) * 2 < (x | y);
    }

    // try every valid next neighbour j and go deeper; every valid chain from i is walked one by one
    static int longestFrom(int i) {
        int result = 1;                       // a[i] alone is a chain
        for (int j = i + 1; j < n; j++) {
            if (canFollow(a[i], a[j])) result = Math.max(result, 1 + longestFrom(j));
        }
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        int best = 0;
        for (int i = 0; i < n; i++) best = Math.max(best, longestFrom(i));   // a chain can start anywhere
        System.out.println(best);
    }
}
