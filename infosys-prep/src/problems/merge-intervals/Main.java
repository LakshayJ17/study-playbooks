import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;   // how many bookings
        int[][] bookings = new int[n][2];        // bookings[i][0] = start, bookings[i][1] = end
        for (int i = 0; i < n; i++) {
            in.nextToken(); bookings[i][0] = (int) in.nval;
            in.nextToken(); bookings[i][1] = (int) in.nval;
        }

        // sort by start time; each start keeps its own end
        Arrays.sort(bookings, Comparator.comparingInt(booking -> booking[0]));

        List<int[]> merged = new ArrayList<>();  // the busy blocks found so far, each as {start, end}
        for (int[] booking : bookings) {
            int start = booking[0], end = booking[1];
            if (!merged.isEmpty() && start <= merged.get(merged.size() - 1)[1]) {
                // this booking starts before (or exactly when) the last block ends: it joins that block
                int[] last = merged.get(merged.size() - 1);
                last[1] = Math.max(last[1], end);    // max, because the booking may end inside the block
            } else {
                merged.add(new int[]{start, end});   // a gap before this booking: it starts a new block
            }
        }

        StringBuilder output = new StringBuilder();
        for (int[] block : merged) output.append(block[0]).append(' ').append(block[1]).append('\n');
        System.out.print(output);
    }
}
