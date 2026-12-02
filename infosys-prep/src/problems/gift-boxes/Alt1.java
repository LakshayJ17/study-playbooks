import java.util.*;

public class Main {
    // Another way: same table, but keep most[used-1][j] + (different types in gifts j .. i-1) for every j in a segment tree.
    static final int IMPOSSIBLE = -1_000_000_000;   // far below any real total
    static int[] tree, lazy;   // tree[node] = largest value in its range; lazy[node] = +1s added to its whole range

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        long[] gifts = new long[n];
        for (int i = 0; i < n; i++) {
            gifts[i] = sc.nextLong();
        }

        if (k > n) { System.out.println(-1); return; }   // k boxes cannot all get a gift

        // previous[i] = position of the previous gift with the same type as gift i (-1 = none)
        int[] previous = new int[n];
        Map<Long, Integer> lastSeen = new HashMap<>();
        for (int i = 0; i < n; i++) {
            previous[i] = lastSeen.getOrDefault(gifts[i], -1);
            lastSeen.put(gifts[i], i);
        }

        tree = new int[4 * n];
        lazy = new int[4 * n];
        int[] row = new int[n + 1];   // row = most[used - 1]; with 0 boxes only "0 gifts" is possible
        Arrays.fill(row, IMPOSSIBLE);
        row[0] = 0;
        for (int used = 1; used <= k; used++) {
            build(1, 0, n - 1, row);  // value at start j = most[used-1][j] + different types in j .. i-1
            int[] newRow = new int[n + 1];   // newRow = most[used]
            Arrays.fill(newRow, IMPOSSIBLE);
            for (int i = 1; i <= n; i++) {
                add(1, 0, n - 1, previous[i - 1] + 1, i - 1);   // gift i-1 is new for every start after its previous copy
                if (i >= used) {
                    int best = largest(1, 0, n - 1, used - 1, i - 1);
                    if (best >= 0) newRow[i] = best;
                }
            }
            row = newRow;
        }
        System.out.println(row[n]);
    }

    static void build(int node, int low, int high, int[] row) {
        lazy[node] = 0;
        if (low == high) { tree[node] = row[low]; return; }
        int mid = (low + high) / 2;
        build(2 * node, low, mid, row);
        build(2 * node + 1, mid + 1, high, row);
        tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]);
    }

    static void add(int node, int low, int high, int left, int right) {      // add 1 to every value at left .. right
        if (right < low || high < left) return;
        if (left <= low && high <= right) { tree[node]++; lazy[node]++; return; }
        int mid = (low + high) / 2;
        add(2 * node, low, mid, left, right);
        add(2 * node + 1, mid + 1, high, left, right);
        tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]) + lazy[node];
    }

    static int largest(int node, int low, int high, int left, int right) {   // the largest value at left .. right
        if (right < low || high < left) return IMPOSSIBLE;
        if (left <= low && high <= right) return tree[node];
        int mid = (low + high) / 2;
        return Math.max(largest(2 * node, low, mid, left, right), largest(2 * node + 1, mid + 1, high, left, right)) + lazy[node];
    }
}
