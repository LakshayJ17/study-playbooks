import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder all = new StringBuilder();
        String line;
        while ((line = br.readLine()) != null) all.append(line).append(' ');
        StringTokenizer st = new StringTokenizer(all.toString());
        String a = st.nextToken();
        String b = st.nextToken();
        int m = a.length(), n = b.length();

        // dp[i][j] = fewest edits to turn the first i letters of a
        //            into the first j letters of b
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 0; i <= m; i++) dp[i][0] = i;   // delete all i letters to get an empty word
        for (int j = 0; j <= n; j++) dp[0][j] = j;   // insert all j letters into an empty word

        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1];             // same last letter: no edit needed
                } else {
                    int replace = dp[i - 1][j - 1];          // replace a's letter with b's letter
                    int delete = dp[i - 1][j];               // delete a's letter
                    int insert = dp[i][j - 1];               // insert b's letter
                    dp[i][j] = 1 + Math.min(replace, Math.min(delete, insert));
                }
            }
        }
        System.out.println(dp[m][n]);
    }
}
