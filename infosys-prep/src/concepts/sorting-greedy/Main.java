import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;     // how many meetings
        long[][] meetings = new long[n][2];        // meetings[i] = {start, end}
        for (int i = 0; i < n; i++) {
            in.nextToken(); meetings[i][0] = (long) in.nval;
            in.nextToken(); meetings[i][1] = (long) in.nval;
        }

        // the meeting that ends first frees the room soonest, so sort by end time (ties: by start time)
        Arrays.sort(meetings, (one, other) -> one[1] != other[1] ? Long.compare(one[1], other[1]) : Long.compare(one[0], other[0]));

        int count = 0;                             // how many meetings we have taken
        long lastEnd = Long.MIN_VALUE;             // end time of the last meeting taken; nothing yet, so any meeting fits
        for (long[] meeting : meetings) {
            long start = meeting[0], end = meeting[1];
            if (start >= lastEnd) {                // it starts after (or exactly when) the last one ends
                count++;
                lastEnd = end;
            }
        }
        System.out.println(count);
    }
}
