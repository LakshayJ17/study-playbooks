import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int total = 0;
        for (int x : a) total += x;
        if (total % 2 == 1) {
            System.out.println("No");         // an odd total cannot be cut into two equal whole halves
            return;
        }
        int target = total / 2;               // one part must add up to exactly half

        // dp[s] = true when some of the numbers seen so far add up to exactly s
        boolean[] dp = new boolean[target + 1];
        dp[0] = true;                         // pick nothing: the sum is 0
        for (int x : a) {
            // walk s DOWNWARDS, so dp[s - x] still means "without x": each number is used at most once
            for (int s = target; s >= x; s--) {
                if (dp[s - x]) dp[s] = true;  // take the old way to make s - x, and add x
            }
        }
        System.out.println(dp[target] ? "Yes" : "No");
    }
}
