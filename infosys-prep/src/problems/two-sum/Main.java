import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); long k = (long) in.nval;

        // value -> how many times it appeared to the LEFT of the current card
        HashMap<Long, Integer> seen = new HashMap<>();
        long pairs = 0;   // can reach about 5 * 10^9, too big for int
        for (int i = 0; i < n; i++) {
            in.nextToken();
            long x = (long) in.nval;
            long need = k - x;                          // the partner that x is looking for
            pairs += seen.getOrDefault(need, 0);        // every earlier copy of need makes one pair with x
            seen.put(x, seen.getOrDefault(x, 0) + 1);   // add x only now, so x never pairs with itself
        }
        System.out.println(pairs);
    }
}
