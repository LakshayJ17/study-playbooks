import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();   // the two words may be on one line or on two lines;
        String t = sc.next();   // next() skips spaces and line breaks either way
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
