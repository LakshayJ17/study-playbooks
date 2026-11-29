import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        int[] a = new int[n];
        for (int i = 0; i < n; i++) { in.nextToken(); a[i] = (int) in.nval; }

        // a mountain looks like: c, c+1, c+2, ..., c+2, c+1, c
        // position i must hold c + (distance of i from the nearer end)
        HashMap<Integer, Integer> count = new HashMap<>();   // count[c] = how many elements vote for c
        for (int i = 0; i < n; i++) {
            int dist = Math.min(i, n - 1 - i);
            int c = a[i] - dist;                 // the c this element "votes" for
            count.merge(c, 1, Integer::sum);     // add 1 to count[c] (starts at 1 if c is new)
        }

        // keep the elements that agree on the most popular c, change the rest
        int best = 0;                            // the most votes that any one c gets
        for (int votes : count.values()) best = Math.max(best, votes);
        System.out.println(n - best);
    }
}
