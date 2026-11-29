import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int n = sc.nextInt();
        HashSet<String> words = new HashSet<>();   // answers "is this a dictionary word?" in one step
        for (int k = 0; k < n; k++) words.add(sc.next());

        int m = s.length();
        // dp[i] = true when the first i letters, s[0..i-1], can be cut into dictionary words
        boolean[] dp = new boolean[m + 1];
        dp[0] = true;                       // the empty start needs no words at all
        for (int i = 1; i <= m; i++) {
            for (int j = 0; j < i; j++) {   // j = where the LAST word of s[0..i-1] starts
                // s[0..j-1] must be cuttable, and s[j..i-1] must be one dictionary word
                if (dp[j] && words.contains(s.substring(j, i))) {
                    dp[i] = true;
                    break;                  // one way is enough
                }
            }
        }
        System.out.println(dp[m] ? "Yes" : "No");
    }
}
