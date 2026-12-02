import java.util.*;

public class Main {
    // Another way: recursion "take it or leave it" from item 0, saving each answer in memo (top-down).
    static int n;
    static int[] weights;
    static long[] values;
    static long[][] memo;   // memo[i][room] = best value from items i .. n-1 with this much room; -1 = not worked out yet

    static long bestFrom(int i, int room) {
        if (i == n) return 0;                            // no items left to decide
        if (memo[i][room] != -1) return memo[i][room];   // already solved: reuse it
        long result = bestFrom(i + 1, room);             // leave item i
        if (weights[i] <= room) {                        // take item i, if it fits
            result = Math.max(result, values[i] + bestFrom(i + 1, room - weights[i]));
        }
        memo[i][room] = result;
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();                      // how many items
        int capacity = sc.nextInt();
        weights = new int[n];
        values = new long[n];
        for (int i = 0; i < n; i++) weights[i] = sc.nextInt();
        for (int i = 0; i < n; i++) values[i] = sc.nextLong();

        memo = new long[n][capacity + 1];
        for (long[] row : memo) Arrays.fill(row, -1);
        System.out.println(bestFrom(0, capacity));
    }
}
