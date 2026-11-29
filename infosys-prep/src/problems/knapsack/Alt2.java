import java.util.*;

public class Main {
    // Another way: recursion "take it or leave it" from item 0, saving each answer in memo (top-down).
    static int n;
    static int[] wt;
    static long[] val;
    static long[][] memo;   // memo[i][w] = best value from items i .. n-1 with room w; -1 = not worked out yet

    static long best(int i, int w) {
        if (i == n) return 0;                      // no items left to decide
        if (memo[i][w] != -1) return memo[i][w];   // already solved: reuse it
        long result = best(i + 1, w);              // leave item i
        if (wt[i] <= w) {                          // take item i, if it fits
            result = Math.max(result, val[i] + best(i + 1, w - wt[i]));
        }
        memo[i][w] = result;
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        int W = sc.nextInt();
        wt = new int[n];
        val = new long[n];
        for (int i = 0; i < n; i++) wt[i] = sc.nextInt();
        for (int i = 0; i < n; i++) val[i] = sc.nextLong();

        memo = new long[n][W + 1];
        for (long[] row : memo) Arrays.fill(row, -1);
        System.out.println(best(0, W));
    }
}
