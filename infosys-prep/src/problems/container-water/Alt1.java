import java.util.*;

public class Main {
    // Another way: visit poles from tallest to shortest; pair each pole with the farthest taller pole seen so far.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] heights = new long[n];
        for (int i = 0; i < n; i++) {
            heights[i] = sc.nextLong();
        }

        // pole positions, from the tallest pole to the shortest
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (first, second) -> Long.compare(heights[second], heights[first]));

        int leftmost = order[0], rightmost = order[0];   // the leftmost and rightmost of the poles seen so far
        long best = 0;                                   // the water can reach 10^9 x 10^5, too big for int
        for (int rank = 1; rank < n; rank++) {
            int i = order[rank];
            // every pole seen so far is at least as tall as pole i,
            // so with any of them the water stops at heights[i]; the farthest one gives the most
            long width = Math.max(i - leftmost, rightmost - i);
            best = Math.max(best, heights[i] * width);
            leftmost = Math.min(leftmost, i);
            rightmost = Math.max(rightmost, i);
        }
        System.out.println(best);
    }
}
