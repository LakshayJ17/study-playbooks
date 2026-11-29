import java.util.*;

public class Main {
    // Another way: divide and conquer. The shortest bar of a block either sets the height or splits the block in two.
    static long[] h;
    static int[][] low;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        h = new long[n];                         // long, so h[m] * width cannot overflow
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();

        // low[k][i] = index of the shortest bar among the 2^k bars that start at index i
        int levels = 1;
        while ((1 << levels) <= n) levels++;
        low = new int[levels][];
        low[0] = new int[n];
        for (int i = 0; i < n; i++) low[0][i] = i;
        for (int k = 1; k < levels; k++) {
            int half = 1 << (k - 1);
            low[k] = new int[n - (1 << k) + 1];
            for (int i = 0; i < low[k].length; i++) {
                int a = low[k - 1][i], b = low[k - 1][i + half];   // two halves of length 2^(k-1)
                low[k][i] = h[a] <= h[b] ? a : b;
            }
        }

        long best = 0;
        ArrayDeque<int[]> todo = new ArrayDeque<>();   // blocks still to solve (a stack, not recursion)
        todo.push(new int[]{0, n - 1});
        while (!todo.isEmpty()) {
            int[] block = todo.pop();
            int lo = block[0], hi = block[1];
            if (lo > hi) continue;
            int m = shortest(lo, hi);
            // a rectangle that covers bar m is at most h[m] tall, so the best one is the full block
            long area = h[m] * (hi - lo + 1);
            if (area > best) best = area;
            // any other rectangle avoids bar m, so it lies wholly on its left or wholly on its right
            todo.push(new int[]{lo, m - 1});
            todo.push(new int[]{m + 1, hi});
        }
        System.out.println(best);
    }

    static int shortest(int lo, int hi) {        // index of the shortest bar in lo..hi, in two lookups
        int k = 31 - Integer.numberOfLeadingZeros(hi - lo + 1);   // the largest power of two that fits
        int a = low[k][lo], b = low[k][hi - (1 << k) + 1];
        return h[a] <= h[b] ? a : b;
    }
}
