import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] intervals = new int[n][2];   // intervals[i][0] = start, intervals[i][1] = end
        for (int i = 0; i < n; i++) {
            intervals[i][0] = sc.nextInt();
            intervals[i][1] = sc.nextInt();
        }

        // sort by start time (Integer.compare is safe; a[0] - b[0] can overflow)
        Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));

        List<int[]> merged = new ArrayList<>();   // each item is {start, end} of one busy block
        for (int[] cur : intervals) {
            int s = cur[0], e = cur[1];
            if (!merged.isEmpty() && s <= merged.get(merged.size() - 1)[1]) {
                // starts before (or exactly when) the last block ends: same block
                int[] last = merged.get(merged.size() - 1);
                last[1] = Math.max(last[1], e);   // max, because e may be inside already
            } else {
                merged.add(new int[]{s, e});      // a gap before s: start a new block
            }
        }

        StringBuilder sb = new StringBuilder();
        for (int[] m : merged) sb.append(m[0]).append(' ').append(m[1]).append('\n');
        System.out.print(sb);
    }
}
