import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (long) in.nval;
        }

        // (x & y) * 2 < (x | y) holds exactly when x and y have different highest bits.
        // So a valid chain is one where the bit length strictly increases.
        int[] best = new int[64];   // best[L] = longest chain ending with bit length L

        for (int i = 0; i < n; i++) {
            long x = a[i];
            int L = 64 - Long.numberOfLeadingZeros(x);   // bit length: 12 -> 4, 0 -> 0
            int cur = 1;
            for (int s = 0; s < L; s++) cur = Math.max(cur, best[s] + 1);  // extend a shorter-bit chain
            best[L] = Math.max(best[L], cur);
        }

        int answer = 0;
        for (int v : best) answer = Math.max(answer, v);
        System.out.println(answer);
    }
}
