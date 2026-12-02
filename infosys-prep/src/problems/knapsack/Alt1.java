import java.util.*;

public class Main {
    // Another way: keep the full 2D table best[i][room] (first i items, this much room) instead of one row.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many items
        int capacity = sc.nextInt();
        int[] weights = new int[n];
        long[] values = new long[n];
        for (int i = 0; i < n; i++) weights[i] = sc.nextInt();
        for (int i = 0; i < n; i++) values[i] = sc.nextLong();

        // best[i][room] = best value using only the first i items, with this much room
        long[][] best = new long[n + 1][capacity + 1];   // row 0 (no items yet) stays all 0
        for (int i = 1; i <= n; i++) {
            for (int room = 0; room <= capacity; room++) {
                best[i][room] = best[i - 1][room];                   // leave item i (its weight is weights[i - 1])
                if (weights[i - 1] <= room) {
                    // take it: the rest of the room comes from the row above
                    long take = best[i - 1][room - weights[i - 1]] + values[i - 1];
                    if (take > best[i][room]) best[i][room] = take;
                }
            }
        }
        System.out.println(best[n][capacity]);
    }
}
