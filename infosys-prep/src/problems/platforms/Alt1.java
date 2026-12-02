import java.util.*;

public class Main {
    // Another way: take the trains in order of arrival, and keep a min-heap of the departure times
    // of the trains still at the station (a min-heap always gives back its smallest value first).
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

        int[][] trains = new int[n][];                 // {arrival, departure} pairs
        for (int i = 0; i < n; i++) trains[i] = new int[]{arrivals[i], departures[i]};
        Arrays.sort(trains, Comparator.comparingInt(train -> train[0]));   // earliest arrival first

        PriorityQueue<Integer> busy = new PriorityQueue<>();   // departure times of the trains at the station
        int best = 0;
        for (int[] train : trains) {
            int arrive = train[0], leave = train[1];
            // trains that left BEFORE this one arrives free their platforms (a tie still needs a platform)
            while (!busy.isEmpty() && busy.peek() < arrive) busy.poll();
            busy.add(leave);                           // this train takes a platform
            best = Math.max(best, busy.size());        // busy.size() = trains at the station right now
        }
        System.out.println(best);
    }
}
