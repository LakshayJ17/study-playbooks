import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) { in.nextToken(); a[i] = (long) in.nval; }

        long cur = a[0];    // best total of a block that ends at the current number
        long best = a[0];   // best total seen anywhere so far
        for (int i = 1; i < n; i++) {     // a[0] is already used, so start at the second number
            long x = a[i];
            // either extend the previous block or start a new block at x
            cur = Math.max(x, cur + x);
            best = Math.max(best, cur);
        }
        System.out.println(best);
    }
}
