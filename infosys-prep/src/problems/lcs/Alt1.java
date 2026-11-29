import java.util.*;

public class Main {
    // Another way: recursion "do the last characters match?" from the full strings down, saving each answer in memo (top-down).
    static String s, t;
    static int[][] memo;   // memo[i][j] = LCS length of the first i chars of s and first j chars of t; -1 = not worked out yet

    static int lcs(int i, int j) {
        if (i == 0 || j == 0) return 0;              // an empty string has nothing in common
        if (memo[i][j] != -1) return memo[i][j];     // already solved: reuse it
        int ans;
        if (s.charAt(i - 1) == t.charAt(j - 1)) {
            ans = lcs(i - 1, j - 1) + 1;             // last characters match: use them
        } else {
            ans = Math.max(lcs(i - 1, j), lcs(i, j - 1));   // drop the last of s, or the last of t
        }
        memo[i][j] = ans;
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        s = sc.next();
        t = sc.next();
        int m = s.length(), n = t.length();
        memo = new int[m + 1][n + 1];
        for (int[] row : memo) Arrays.fill(row, -1);
        System.out.println(lcs(m, n));
    }
}
