import java.util.*;

public class Main {
    // Another way: divide and conquer. The shortest bar of a block either sets the height or splits the block in two.
    static long[] heights;
    static int[][] shortest;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                    // how many bars
        heights = new long[n];                   // long, so heights[lowest] * width cannot overflow
        for (int i = 0; i < n; i++) heights[i] = sc.nextLong();

        // shortest[level][i] = position of the shortest bar among the 2^level bars that start at position i
        int levels = 1;
        while ((1 << levels) <= n) levels++;
        shortest = new int[levels][];
        shortest[0] = new int[n];
        for (int i = 0; i < n; i++) shortest[0][i] = i;
        for (int level = 1; level < levels; level++) {
            int half = 1 << (level - 1);
            shortest[level] = new int[n - (1 << level) + 1];
            for (int i = 0; i < shortest[level].length; i++) {
                int left = shortest[level - 1][i];           // shortest bar of the left half
                int right = shortest[level - 1][i + half];   // shortest bar of the right half
                shortest[level][i] = heights[left] <= heights[right] ? left : right;
            }
        }

        long best = 0;
        ArrayDeque<int[]> todo = new ArrayDeque<>();   // blocks still to solve (a stack, not recursion)
        todo.push(new int[]{0, n - 1});
        while (!todo.isEmpty()) {
            int[] block = todo.pop();
            int start = block[0], end = block[1];
            if (start > end) continue;
            int lowest = shortestIn(start, end);
            // a rectangle that covers bar lowest is at most heights[lowest] tall, so the best one is the full block
            long area = heights[lowest] * (end - start + 1);
            if (area > best) best = area;
            // any other rectangle avoids bar lowest, so it lies wholly on its left or wholly on its right
            todo.push(new int[]{start, lowest - 1});
            todo.push(new int[]{lowest + 1, end});
        }
        System.out.println(best);
    }

    static int shortestIn(int start, int end) {  // position of the shortest bar in start..end, in two lookups
        int level = 31 - Integer.numberOfLeadingZeros(end - start + 1);   // the largest power of two that fits
        int left = shortest[level][start];
        int right = shortest[level][end - (1 << level) + 1];
        return heights[left] <= heights[right] ? left : right;
    }
}
