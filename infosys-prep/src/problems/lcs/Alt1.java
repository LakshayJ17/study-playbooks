import java.util.*;

public class Main {
    // Another way: recursion "do the last letters match?" from the full strings down, saving each answer in memo (top-down).
    static String first, second;
    static int[][] memo;   // memo[i][j] = LCS length of the first i letters of first and first j of second; -1 = not worked out yet

    static int longestCommon(int i, int j) {
        if (i == 0 || j == 0) return 0;              // an empty part has nothing in common
        if (memo[i][j] != -1) return memo[i][j];     // already solved: reuse it
        int result;
        if (first.charAt(i - 1) == second.charAt(j - 1)) {
            result = longestCommon(i - 1, j - 1) + 1;                         // last letters match: use them
        } else {
            result = Math.max(longestCommon(i - 1, j), longestCommon(i, j - 1));   // drop one last letter
        }
        memo[i][j] = result;
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        first = sc.next();
        second = sc.next();
        int m = first.length(), n = second.length();   // how many letters in each string
        memo = new int[m + 1][n + 1];
        for (int[] row : memo) Arrays.fill(row, -1);
        System.out.println(longestCommon(m, n));
    }
}
