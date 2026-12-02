// Brute force: join any two bookings that overlap or touch, and repeat until no pair joins.
import java.util.*;

public class Main {
    // return the places {i, j} of two bookings that overlap or touch, or null
    static int[] findPair(List<int[]> intervals) {
        for (int i = 0; i < intervals.size(); i++) {
            for (int j = i + 1; j < intervals.size(); j++) {
                int[] a = intervals.get(i), b = intervals.get(j);
                if (a[0] <= b[1] && b[0] <= a[1]) return new int[]{i, j};
            }
        }
        return null;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<int[]> intervals = new ArrayList<>();   // each item is {start, end}
        for (int i = 0; i < n; i++) {
            int s = sc.nextInt(), e = sc.nextInt();
            intervals.add(new int[]{s, e});
        }

        while (true) {                                // keep joining pairs until no pair joins
            int[] pair = findPair(intervals);
            if (pair == null) break;
            int[] a = intervals.get(pair[0]), b = intervals.get(pair[1]);
            intervals.set(pair[0], new int[]{Math.min(a[0], b[0]), Math.max(a[1], b[1])});   // one bigger booking covers both
            intervals.remove(pair[1]);
        }

        intervals.sort((x, y) -> Integer.compare(x[0], y[0]));   // print the blocks in order of start time
        StringBuilder sb = new StringBuilder();
        for (int[] m : intervals) sb.append(m[0]).append(' ').append(m[1]).append('\n');
        System.out.print(sb);
    }
}
