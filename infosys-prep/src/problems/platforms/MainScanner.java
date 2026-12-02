import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                          // n = how many trains
        int[] arrivals = new int[n];
        int[] departures = new int[n];
        for (int i = 0; i < n; i++) {
            arrivals[i] = sc.nextInt();
        }
        for (int i = 0; i < n; i++) {
            departures[i] = sc.nextInt();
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
