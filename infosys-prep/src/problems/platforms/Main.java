import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;                         // n = how many trains
        int[] arrivals = new int[n];
        int[] departures = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            arrivals[i] = (int) in.nval;
        }
        for (int i = 0; i < n; i++) {
            in.nextToken();
            departures[i] = (int) in.nval;
        }

        Arrays.sort(arrivals);       // arrival times, sorted
        Arrays.sort(departures);     // departure times, sorted separately

        int i = 0;                   // i = position of the next arrival to handle
        int j = 0;                   // j = position of the next departure to handle
        int platforms = 0;           // trains standing at the station right now
        int best = 0;                // the most platforms needed at any moment so far
        while (i < n) {
            if (arrivals[i] <= departures[j]) {   // the next event is an arrival (on a tie, the arrival goes first)
                platforms++;
                i++;
                best = Math.max(best, platforms);
            } else {                              // the next event is a departure: one platform becomes free
                platforms--;
                j++;
            }
        }
        System.out.println(best);
    }
}
