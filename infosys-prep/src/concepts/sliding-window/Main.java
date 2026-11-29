import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); long S = (long) in.nval;
        long[] a = new long[n];                 // positive numbers
        for (int i = 0; i < n; i++) { in.nextToken(); a[i] = (long) in.nval; }

        int L = 0;
        long windowSum = 0;
        int best = 0;
        for (int R = 0; R < n; R++) {
            windowSum += a[R];                  // expand: a[R] comes in
            while (windowSum > S) {             // too big: shrink from the left
                windowSum -= a[L];
                L++;
            }
            best = Math.max(best, R - L + 1);   // window L..R is valid now
        }
        System.out.println(best);
    }
}
