import java.util.*;

public class Main {
    // Another way: the same table, but keep only two rows (prev = row i - 1, cur = row i), so memory is O(n).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        String t = sc.next();
        int m = s.length(), n = t.length();

        int[] prev = new int[n + 1];          // row 0: all 0
        for (int i = 1; i <= m; i++) {
            int[] cur = new int[n + 1];       // cur[0] = 0: column 0 is always 0
            for (int j = 1; j <= n; j++) {
                if (s.charAt(i - 1) == t.charAt(j - 1)) {
                    cur[j] = prev[j - 1] + 1;                    // match: diagonal + 1
                } else {
                    cur[j] = Math.max(prev[j], cur[j - 1]);      // best of up and left
                }
            }
            prev = cur;                       // row i becomes "the row above" for row i + 1
        }
        System.out.println(prev[n]);
    }
}
