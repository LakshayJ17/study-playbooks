import java.util.*;

public class Main {
    // Another way: take the trains in order of arrival and keep a min-heap of the departure times of the trains still at the station.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n], dep = new int[n];
        for (int i = 0; i < n; i++) { arr[i] = sc.nextInt(); }
        for (int i = 0; i < n; i++) { dep[i] = sc.nextInt(); }

        int[][] trains = new int[n][];                 // {arrival, departure} pairs
        for (int i = 0; i < n; i++) trains[i] = new int[]{arr[i], dep[i]};
        Arrays.sort(trains, (x, y) -> Integer.compare(x[0], y[0]));   // earliest arrival first

        PriorityQueue<Integer> busy = new PriorityQueue<>();   // departure times of the trains at the station
        int best = 0;
        for (int[] t : trains) {
            int a = t[0], d = t[1];
            // trains that left BEFORE this one arrives free their platforms (a tie still needs a platform)
            while (!busy.isEmpty() && busy.peek() < a) busy.poll();
            busy.add(d);                               // this train takes a platform
            best = Math.max(best, busy.size());        // busy.size() = trains at the station right now
        }
        System.out.println(best);
    }
}
