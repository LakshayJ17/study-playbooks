import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;          // how many items
        in.nextToken(); int capacity = (int) in.nval;   // the bag holds at most this many kg
        int[] weights = new int[n];
        long[] values = new long[n];           // long: values up to 10^9 add past the int limit
        for (int i = 0; i < n; i++) { in.nextToken(); weights[i] = (int) in.nval; }
        for (int i = 0; i < n; i++) { in.nextToken(); values[i] = (long) in.nval; }

        // best[room] = best total value that fits in a bag with this much room, using the items seen so far
        long[] best = new long[capacity + 1];
        for (int i = 0; i < n; i++) {
            // go DOWN so best[room - weights[i]] still means "without item i" (each item once)
            for (int room = capacity; room >= weights[i]; room--) {
                long take = best[room - weights[i]] + values[i];   // value if we put item i in
                if (take > best[room]) best[room] = take;
            }
        }
        System.out.println(best[capacity]);
    }
}
