import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[] h = new long[n];
        for (int i = 0; i < n; i++) { in.nextToken(); h[i] = (long) in.nval; }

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
