import java.util.*;

public class Main {
    // Another way: sort the running totals (with their day numbers), then count matching earlier totals by binary search.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many days
        long target = sc.nextLong();
        long[] profits = new long[n];          // the profit of each day (a loss is negative)
        for (int i = 0; i < n; i++) {
            profits[i] = sc.nextLong();
        }

        long[] totals = new long[n + 1];       // totals[day] = total of days 1..day; totals[0] = 0 stands for "before day 1"
        for (int day = 1; day <= n; day++) totals[day] = totals[day - 1] + profits[day - 1];

        // sort the (total, day) pairs: equal totals sit together, in day order
        long[][] pairs = new long[n + 1][];
        for (int day = 0; day <= n; day++) pairs[day] = new long[] { totals[day], day };
        Arrays.sort(pairs, (first, second) -> first[0] != second[0] ? Long.compare(first[0], second[0]) : Long.compare(first[1], second[1]));

        long count = 0;    // can reach about 5 * 10^9, too big for int
        for (int day = 1; day <= n; day++) {
            long before = totals[day] - target;   // a stretch ending on this day starts right after a day whose total is 'before'
            // the pairs (before, earlier day) with earlier day < day sit between these two positions
            count += firstAtLeast(pairs, before, day) - firstAtLeast(pairs, before, -1);
        }
        System.out.println(count);
    }

    // the first position in pairs whose pair is >= (value, day)
    static int firstAtLeast(long[][] pairs, long value, long day) {
        int low = 0, high = pairs.length;
        while (low < high) {
            int mid = (low + high) / 2;
            long[] pair = pairs[mid];
            if (pair[0] < value || (pair[0] == value && pair[1] < day)) low = mid + 1; else high = mid;
        }
        return low;
    }
}
