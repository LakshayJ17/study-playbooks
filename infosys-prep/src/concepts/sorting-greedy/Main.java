import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[][] meetings = new long[n][2];        // meetings[i] = {start, end}
        for (int i = 0; i < n; i++) {
            in.nextToken(); meetings[i][0] = (long) in.nval;
            in.nextToken(); meetings[i][1] = (long) in.nval;
        }

        // the meeting that ends first frees the room soonest, so sort by end time
        Arrays.sort(meetings, (x, y) -> x[1] != y[1] ? Long.compare(x[1], y[1]) : Long.compare(x[0], y[0]));

        int count = 0;
        long lastEnd = Long.MIN_VALUE;             // nothing taken yet, so any meeting fits
        for (long[] m : meetings) {
            long start = m[0], end = m[1];
            if (start >= lastEnd) {                // fits after the last meeting
                count++;
                lastEnd = end;
            }
        }
        System.out.println(count);
    }
}
