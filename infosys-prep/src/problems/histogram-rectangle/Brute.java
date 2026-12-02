// Brute force: try every block start..end of bars, keeping the shortest bar as end moves right.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                    // how many bars
        long[] heights = new long[n];            // long, so the area cannot overflow
        for (int i = 0; i < n; i++) heights[i] = sc.nextLong();

        long best = 0;
        for (int start = 0; start < n; start++) {          // first bar of the block
            long shortest = heights[start];                // shortest bar in start..end so far
            for (int end = start; end < n; end++) {        // last bar of the block, moving right
                shortest = Math.min(shortest, heights[end]);
                long area = shortest * (end - start + 1);  // the block is 'shortest' tall and end - start + 1 wide
                best = Math.max(best, area);
            }
        }
        System.out.println(best);
    }
}
