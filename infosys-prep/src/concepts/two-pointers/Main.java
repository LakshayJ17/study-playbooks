import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[] a = new long[n];                 // already sorted, smallest first
        for (int i = 0; i < n; i++) { in.nextToken(); a[i] = (long) in.nval; }
        in.nextToken(); long target = (long) in.nval;

        int L = 0, R = n - 1;
        while (L < R) {
            long s = a[L] + a[R];
            if (s == target) {
                System.out.println(L + " " + R);
                return;
            }
            if (s > target) R--;   // too big: a[R] cannot pair with anyone, drop it
            else L++;              // too small: a[L] cannot pair with anyone, drop it
        }
        System.out.println(-1);
    }
}
