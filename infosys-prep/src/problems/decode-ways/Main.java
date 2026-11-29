import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1_000_000_007L;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String s = st.nextToken();
        int n = s.length();

        // dp[i] = number of ways to decode the first i digits, s[0..i-1], modulo MOD
        long[] dp = new long[n + 1];
        dp[0] = 1;                            // the empty start: one way (decode nothing yet)
        for (int i = 1; i <= n; i++) {
            // the last letter uses ONE digit, s[i-1]: it must be 1..9 (a lone 0 is no letter)
            if (s.charAt(i - 1) != '0') dp[i] = dp[i - 1];
            // the last letter uses TWO digits, s[i-2] and s[i-1]: together they must make 10..26
            if (i >= 2) {
                int two = Integer.parseInt(s.substring(i - 2, i));
                if (two >= 10 && two <= 26) dp[i] = (dp[i] + dp[i - 2]) % MOD;
            }
        }
        System.out.println(dp[n]);
    }
}
