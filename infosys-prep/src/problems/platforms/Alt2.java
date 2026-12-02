import java.util.*;

public class Main {
    // Another way: times are HHMM numbers from 0 to 2359, so keep one box per time
    // and do a running total (a "difference array").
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

        int[] change = new int[2361];      // change[time] = how much the number of trains goes up or down at that time
        for (int i = 0; i < n; i++) {
            change[arrivals[i]]++;         // from its arrival time the train holds a platform
            change[departures[i] + 1]--;   // it still holds it at its departure time; the platform is free one minute later
        }

        int platforms = 0, best = 0;
        for (int time = 0; time < 2360; time++) {   // walk the day from time 0 to 2359
            platforms += change[time];              // trains at the station at this time
            best = Math.max(best, platforms);
        }
        System.out.println(best);
    }
}
