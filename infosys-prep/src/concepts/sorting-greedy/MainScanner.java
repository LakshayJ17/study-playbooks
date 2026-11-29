import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[][] meetings = new long[n][2];        // meetings[i] = {start, end}
        for (int i = 0; i < n; i++) {
            meetings[i][0] = sc.nextLong();
            meetings[i][1] = sc.nextLong();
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
