import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;   // how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken(); numbers[i] = (int) in.nval;
        }

        // Every mountain is a start number plus a fixed pattern: 0 1 2 ... up to the middle, then back down to 0.
        HashMap<Integer, Integer> count = new HashMap<>();   // count[start] = how many numbers fit the mountain with this start
        for (int i = 0; i < n; i++) {
            int pattern = Math.min(i, n - 1 - i);   // the pattern at position i: counts up to the middle, then down
            int start = numbers[i] - pattern;       // the only mountain this number fits starts here
            count.merge(start, 1, Integer::sum);    // add 1 to count[start] (it becomes 1 if start is new)
        }

        int keep = 0;                               // the most numbers that fit one mountain: they can stay
        for (int fits : count.values()) keep = Math.max(keep, fits);
        System.out.println(n - keep);               // every other number must change
    }
}
