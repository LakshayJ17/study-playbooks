import java.io.*;
import java.util.*;

public class Main {
    // solve() is a separate method, so the data it shares with main() lives in the class
    static int n;                                          // how many numbers
    static int[] nums;
    static ArrayList<Integer> path = new ArrayList<>();    // the numbers taken so far on the current route
    static StringBuilder subsets = new StringBuilder();    // every finished subset, one per line

    // Decide the number at position i (take it or leave it), then all the numbers after it.
    static void solve(int i) {
        if (i == n) {                          // base case: every number has been decided
            StringBuilder line = new StringBuilder();
            for (int num : path) {
                if (line.length() > 0) line.append(' ');
                line.append(num);
            }
            subsets.append('{').append(line).append("}\n");
            return;
        }
        path.add(nums[i]);                     // choice 1: take nums[i]
        solve(i + 1);                          // explore everything after this choice
        path.remove(path.size() - 1);          // undo the choice (the backtrack)
        solve(i + 1);                          // choice 2: leave nums[i] out
    }

    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); n = (int) in.nval;
        nums = new int[n];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            nums[i] = (int) in.nval;
        }
        solve(0);
        System.out.print(subsets);
    }
}
