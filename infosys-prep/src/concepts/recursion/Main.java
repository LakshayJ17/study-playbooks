import java.io.*;
import java.util.*;

public class Main {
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

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); n = (int) in.nval;
        nums = new int[n];
        for (int i = 0; i < n; i++) { in.nextToken(); nums[i] = (int) in.nval; }
        solve(0);
        System.out.print(out);
    }
}
