import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); int k = (int) in.nval;
        long[] raw = new long[n];
        for (int i = 0; i < n; i++) { in.nextToken(); raw[i] = (long) in.nval; }

        if (k > n) { System.out.println(-1); return; }   // cannot make k non-empty boxes

        // map each type to a small id 0..n-1 so it can index the seen array
        Map<Long, Integer> id = new HashMap<>();
        int[] gifts = new int[n];
        for (int i = 0; i < n; i++) gifts[i] = id.computeIfAbsent(raw[i], x -> id.size());

        // dp[b][i] = best total for the first i gifts packed into b boxes (-1 = impossible)
        int[][] dp = new int[k + 1][n + 1];
        for (int[] row : dp) Arrays.fill(row, -1);
        dp[0][0] = 0;

        for (int b = 1; b <= k; b++) {
            for (int i = b; i <= n; i++) {
                boolean[] seen = new boolean[n];   // seen[type] = true once that type is inside the last box
                int distinct = 0;                  // how many different types the last box holds
                int best = -1;
                for (int j = i - 1; j >= b - 1; j--) {          // last box = gifts j .. i-1
                    if (!seen[gifts[j]]) { seen[gifts[j]] = true; distinct++; }   // grow the box one gift to the left
                    if (dp[b - 1][j] >= 0) best = Math.max(best, dp[b - 1][j] + distinct);
                }
                dp[b][i] = best;
            }
        }
        System.out.println(dp[k][n]);
    }
}
