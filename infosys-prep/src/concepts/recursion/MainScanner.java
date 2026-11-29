import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    static int n;
    static int[] nums;
    static ArrayList<Integer> path = new ArrayList<>();   // numbers chosen on the current route
    static StringBuilder out = new StringBuilder();       // finished subsets

    static void solve(int i) {
        // base case: every number has been decided
        if (i == n) {
            out.append('{');
            for (int k = 0; k < path.size(); k++) {
                if (k > 0) out.append(' ');
                out.append(path.get(k));
            }
            out.append("}\n");
            return;
        }
        path.add(nums[i]);              // choice 1: take nums[i]
        solve(i + 1);                   // explore everything after this choice
        path.remove(path.size() - 1);   // undo the choice (the backtrack)
        solve(i + 1);                   // choice 2: leave nums[i]
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        nums = new int[n];
        for (int i = 0; i < n; i++) { nums[i] = sc.nextInt(); }
        solve(0);
        System.out.print(out);
    }
}
