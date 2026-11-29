import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) { in.nextToken(); a[i] = (long) in.nval; }

        long evenSum = 0;   // positions 0, 2, 4, ...
        long oddSum = 0;    // positions 1, 3, 5, ...  (long: the sums can pass 2 * 10^9)
        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) evenSum += a[i];
            else oddSum += a[i];
        }
        System.out.println(evenSum - oddSum);
    }
}
