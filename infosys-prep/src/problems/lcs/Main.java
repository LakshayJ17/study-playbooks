import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());
        String s = st.nextToken();
        String t = st.nextToken();
        int m = s.length(), n = t.length();

        // dp[i][j] = LCS length of the first i chars of s and first j chars of t
        int[][] dp = new int[m + 1][n + 1];   // row 0 and column 0 stay 0
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (s.charAt(i - 1) == t.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;             // match: diagonal + 1
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);  // best of up and left
                }
            }
        }
        System.out.println(dp[m][n]);
    }
}
