import java.io.*;

public class Main {
    static final long MOD = 1_000_000_007L;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String digits = br.readLine().trim();     // the digit string, read as text
        int n = digits.length();                  // how many digits

        // ways[i] = how many ways the first i digits can be read as letters (modulo MOD)
        long[] ways = new long[n + 1];
        ways[0] = 1;                              // before any digit: one way (nothing read yet)
        for (int i = 1; i <= n; i++) {
            // the last letter uses ONE digit, digits[i-1]: it must be 1..9 (a lone 0 is no letter)
            if (digits.charAt(i - 1) != '0') ways[i] = ways[i - 1];
            // the last letter uses TWO digits, digits[i-2] and digits[i-1]: together they must make 10..26
            if (i >= 2) {
                int pair = Integer.parseInt(digits.substring(i - 2, i));
                if (pair >= 10 && pair <= 26) ways[i] = (ways[i] + ways[i - 2]) % MOD;
            }
        }
        System.out.println(ways[n]);
    }
}
