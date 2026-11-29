import java.util.*;

public class Main {
    // Another way: a DP table; pal[i][j] says whether s[i..j] is a palindrome, filled from short pieces to long ones.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int n = s.length();

        boolean[][] pal = new boolean[n][n];      // pal[i][j] is true when s[i..j] is a palindrome
        for (int i = 0; i < n; i++) pal[i][i] = true;   // one letter is always a palindrome
        int start = 0, best = 1;
        for (int length = 2; length <= n; length++) {   // short pieces first, so pal[i+1][j-1] is ready when needed
            for (int i = 0; i + length - 1 < n; i++) {  // i from left to right, so a tie keeps the earlier start
                int j = i + length - 1;
                // s[i..j] is a palindrome when its two ends match and the inside s[i+1..j-1] is one
                if (s.charAt(i) == s.charAt(j) && (length == 2 || pal[i + 1][j - 1])) {
                    pal[i][j] = true;
                    if (length > best) {
                        best = length;
                        start = i;
                    }
                }
            }
        }

        System.out.println(s.substring(start, start + best));
    }
}
