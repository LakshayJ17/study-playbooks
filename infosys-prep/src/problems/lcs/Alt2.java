import java.util.*;

public class Main {
    // Another way: the same table, but keep only two rows (above = row i - 1, row = row i), so memory is O(n).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String first = sc.next();
        String second = sc.next();
        int m = first.length(), n = second.length();   // how many letters in each string

        int[] above = new int[n + 1];         // row 0: all 0
        for (int i = 1; i <= m; i++) {
            int[] row = new int[n + 1];       // row[0] = 0: column 0 is always 0
            for (int j = 1; j <= n; j++) {
                if (first.charAt(i - 1) == second.charAt(j - 1)) {
                    row[j] = above[j - 1] + 1;                   // match: up-left + 1
                } else {
                    row[j] = Math.max(above[j], row[j - 1]);     // bigger of up and left
                }
            }
            above = row;                      // row i becomes "the row above" for row i + 1
        }
        System.out.println(above[n]);
    }
}
