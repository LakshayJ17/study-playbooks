// Brute force: try every order of the numbers (n! of them), glue each, keep the biggest.
import java.util.*;

public class Main {
    static String best = "";

    // build every order: add one unused number at a time
    static void tryAll(String[] nums, boolean[] used, String glued, int count) {
        if (count == nums.length) {
            // all glued strings have the same length, so text order is number order
            if (glued.compareTo(best) > 0) best = glued;
            return;
        }
        for (int i = 0; i < nums.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            tryAll(nums, used, glued + nums[i], count + 1);
            used[i] = false;                  // undo, so the next order can use it
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[] nums = new String[n];
        for (int i = 0; i < n; i++) nums[i] = sc.next();   // keep them as strings

        tryAll(nums, new boolean[n], "", 0);

        String result = best;
        if (result.charAt(0) == '0') result = "0";          // every number was 0
        System.out.println(result);
    }
}
