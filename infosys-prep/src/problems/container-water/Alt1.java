import java.util.*;

public class Main {
    // Another way: visit poles from tallest to shortest; pair each pole with the farthest taller pole seen so far.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) { h[i] = sc.nextLong(); }

        // pole indexes from the tallest pole to the shortest
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (x, y) -> Long.compare(h[y], h[x]));

        int leftmost = order[0], rightmost = order[0];   // the leftmost and rightmost poles seen so far
        long best = 0;                                   // area can reach 10^9 x 10^5, too big for int
        for (int k = 1; k < n; k++) {
            int i = order[k];
            // every pole seen so far is at least as tall as pole i,
            // so with any of them the water stops at h[i]; the farthest one gives the most
            long width = Math.max(i - leftmost, rightmost - i);
            best = Math.max(best, h[i] * width);
            leftmost = Math.min(leftmost, i);
            rightmost = Math.max(rightmost, i);
        }
        System.out.println(best);
    }
}
