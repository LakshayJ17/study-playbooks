import java.util.*;

public class Main {
    // Another way: recursion with a memo (top-down). finish(mask, i) = cheapest way to visit the rest and get home from city i.
    static int n, full;     // n = how many cities; full = the mask with every city visited
    static long[][] cost;   // cost[i][j] = travel from city i to city j
    static long[][] memo;   // memo[mask][i] = answer of finish(mask, i); -1 = not worked out yet

    static long finish(int mask, int i) {
        if (mask == full) return cost[i][0];              // everything visited: just go home
        if (memo[mask][i] != -1) return memo[mask][i];    // asked before: reuse the saved answer
        long best = Long.MAX_VALUE;
        for (int j = 0; j < n; j++) {
            if ((mask & (1 << j)) == 0)                   // try each unvisited city j as the next stop
                best = Math.min(best, cost[i][j] + finish(mask | (1 << j), j));
        }
        memo[mask][i] = best;
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        cost = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cost[i][j] = sc.nextLong();
        full = (1 << n) - 1;
        memo = new long[1 << n][n];
        for (long[] row : memo) Arrays.fill(row, -1);
        System.out.println(finish(1, 0));                 // start at city 0 with only city 0 visited
    }
}
