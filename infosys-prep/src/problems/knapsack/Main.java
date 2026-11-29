import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        in.nextToken(); int W = (int) in.nval;
        int[] wt = new int[n];
        long[] val = new long[n];
        for (int i = 0; i < n; i++) { in.nextToken(); wt[i] = (int) in.nval; }
        for (int i = 0; i < n; i++) { in.nextToken(); val[i] = (long) in.nval; }

        long[] dp = new long[W + 1];   // dp[w] = best value with capacity w, using items seen so far
        for (int i = 0; i < n; i++) {
            // go DOWN so dp[w - wt[i]] still means "without item i" (each item once)
            for (int w = W; w >= wt[i]; w--) {
                long take = dp[w - wt[i]] + val[i];
                if (take > dp[w]) dp[w] = take;
            }
        }
        System.out.println(dp[W]);
    }
}
