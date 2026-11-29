import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) {
            while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // the numbers may be on the next line
            a[i] = Integer.parseInt(st.nextToken());
        }

        int total = 0;
        for (int x : a) total += x;
        if (total % 2 == 1) {
            System.out.println("No");         // an odd total cannot be cut into two equal whole halves
            return;
        }
        int target = total / 2;               // one part must add up to exactly half

        // dp[s] = true when some of the numbers seen so far add up to exactly s
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;                         // pick nothing: the sum is 0
        for (int x : a) {
            // walk s DOWNWARDS, so dp[s - x] still means "without x": each number is used at most once
            for (int s = target; s >= x; s--) {
                if (dp[s - x]) dp[s] = true;  // take the old way to make s - x, and add x
            }
        }
        System.out.println(dp[target] ? "Yes" : "No");
    }
}
