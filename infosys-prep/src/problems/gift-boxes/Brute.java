// Brute force: try every way to place the k - 1 cuts, counting the different types in each box from scratch.
import java.util.*;

public class Main {
    static int n;
    static long[] gifts;

    // different types among gifts[from .. to-1], counted from scratch
    static int distinct(int from, int to) {
        Set<Long> seen = new HashSet<>();
        for (int i = from; i < to; i++) seen.add(gifts[i]);
        return seen.size();
    }

    // the best total when gifts[start ..] must go into exactly 'boxes' boxes, trying every cut (no table)
    static int bestTotal(int start, int boxes) {
        if (boxes == 1) return distinct(start, n);               // the last box takes every gift that is left
        int best = -1;
        for (int end = start + 1; end <= n - boxes + 1; end++) { // this box is gifts[start .. end-1]
            int here = distinct(start, end);
            best = Math.max(best, here + bestTotal(end, boxes - 1));
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        int k = sc.nextInt();
        gifts = new long[n];
        for (int i = 0; i < n; i++) {
            gifts[i] = sc.nextLong();
        }

        if (k > n) {                                             // k boxes cannot all get a gift
            System.out.println(-1);
            return;
        }
        System.out.println(bestTotal(0, k));
    }
}
