import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); long k = (long) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            a[i] = (long) in.nval;
        }

        HashMap<Long, Integer> seen = new HashMap<>();   // value -> how many times it appeared to the LEFT
        long pairs = 0;                                    // long: the answer can reach about 5 * 10^9
        for (int i = 0; i < n; i++) {
            long x = a[i];
            long need = k - x;                             // the partner that x is looking for
            pairs += seen.getOrDefault(need, 0);           // every earlier copy of need makes one pair with x
            seen.put(x, seen.getOrDefault(x, 0) + 1);      // add x only now, so x never pairs with itself
        }
        System.out.println(pairs);
    }
}
