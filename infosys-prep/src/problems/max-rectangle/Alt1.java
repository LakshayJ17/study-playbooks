import java.util.*;

public class Main {
    // Another way: DP with three arrays per row: the bar height h, and how far left (start) and right (end) that bar can stretch.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int R = sc.nextInt(), C = sc.nextInt();
        int[] h = new int[C];        // h[c] = unbroken 1s in column c, counting up from the current row
        int[] start = new int[C];    // start[c] = first column the bar of height h[c] can stretch to
        int[] end = new int[C];      // end[c] = one past the last column it can stretch to
        Arrays.fill(end, C);
        int best = 0;
        int[] row = new int[C];
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) row[c] = sc.nextInt();
            int curStart = 0;                          // first column of the current run of 1s in this row
            for (int c = 0; c < C; c++) {
                if (row[c] == 1) {
                    h[c]++;
                    start[c] = Math.max(start[c], curStart);   // limited by the rows above AND by this row
                } else {
                    h[c] = 0;
                    start[c] = 0;                      // reset: no bar here, so no limit for the row below
                    curStart = c + 1;
                }
            }
            int curEnd = C;                            // one past the last column of the current run, walking right to left
            for (int c = C - 1; c >= 0; c--) {
                if (row[c] == 1) {
                    end[c] = Math.min(end[c], curEnd);
                } else {
                    end[c] = C;
                    curEnd = c;
                }
            }
            for (int c = 0; c < C; c++) best = Math.max(best, h[c] * (end[c] - start[c]));
        }
        System.out.println(best);
    }
}
