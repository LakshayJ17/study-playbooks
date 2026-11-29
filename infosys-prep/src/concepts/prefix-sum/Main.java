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

        // prefix[k] = sum of the first k numbers; prefix[0] = 0
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + a[i];
        }

        in.nextToken(); int q = (int) in.nval;
        StringBuilder out = new StringBuilder();
        for (int query = 0; query < q; query++) {
            in.nextToken(); int l = (int) in.nval;
            in.nextToken(); int r = (int) in.nval;
            out.append(prefix[r + 1] - prefix[l]).append('\n');   // sum of a[l..r]
        }
        System.out.print(out);
    }
}
