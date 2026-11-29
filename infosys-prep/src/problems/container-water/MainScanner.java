import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) { h[i] = sc.nextLong(); }

        int L = 0, R = n - 1;        // one pointer at each end: the widest container first
        long best = 0;               // area can reach 10^9 x 10^5, too big for int
        while (L < R) {
            long width = R - L;
            long height = Math.min(h[L], h[R]);   // water stops at the shorter pole
            best = Math.max(best, height * width);
            if (h[L] < h[R]) {
                L++;                 // the left pole is shorter: it can never do better, drop it
            } else {
                R--;                 // the right pole is shorter (or equal): drop it
            }
        }
        System.out.println(best);
    }
}
