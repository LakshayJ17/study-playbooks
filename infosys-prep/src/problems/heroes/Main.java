import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); long m = (long) in.nval;
        in.nextToken(); long h = (long) in.nval;
        long[] villains = new long[n];
        long remaining = 0;
        for (int i = 0; i < n; i++) {
            in.nextToken(); villains[i] = (long) in.nval;
            remaining += villains[i];
        }

        // total health of all heroes together (can reach 2 * 10^14, so long)
        long heroTotal = m * h;

        // every fight takes the same amount from both sides,
        // so the heroes lose exactly sum(villains) health in total.
        int removed = 0;
        while (remaining > heroTotal) {        // too strong: drop the front villain
            remaining -= villains[removed];
            removed++;
        }
        System.out.println(removed);
    }
}
