import java.util.*;

public class Main {
    // Another way: same dp, but keep dp[b-1][j] + distinct(j .. i-1) for every j in a segment tree (range +1, range max).
    static final int NEG = -1_000_000_000;   // stands for "impossible": far below any real total
    static int[] tree, lazy;                 // tree[node] = largest value in its range; lazy[node] = +1s added to the whole range

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        long[] gifts = new long[n];
        for (int i = 0; i < n; i++) gifts[i] = sc.nextLong();

        if (k > n) { System.out.println(-1); return; }   // cannot make k non-empty boxes

        // prev[i] = position of the previous gift with the same type as gift i (-1 = none)
        int[] prev = new int[n];
        Map<Long, Integer> last = new HashMap<>();
        for (int i = 0; i < n; i++) {
            prev[i] = last.getOrDefault(gifts[i], -1);
            last.put(gifts[i], i);
        }

        tree = new int[4 * n];
        lazy = new int[4 * n];
        int[] row = new int[n + 1];   // row = dp[b - 1]; with 0 boxes only "0 gifts" is possible
        Arrays.fill(row, NEG);
        row[0] = 0;
        for (int b = 1; b <= k; b++) {
            build(1, 0, n - 1, row);  // value at j = dp[b-1][j] + distinct(j .. i-1); the box starts empty
            int[] cur = new int[n + 1];   // cur = dp[b]
            Arrays.fill(cur, NEG);
            for (int i = 1; i <= n; i++) {
                add(1, 0, n - 1, prev[i - 1] + 1, i - 1);   // gift i-1 is new for every start after its previous copy
                if (i >= b) {
                    int best = query(1, 0, n - 1, b - 1, i - 1);
                    if (best >= 0) cur[i] = best;
                }
            }
            row = cur;
        }
        System.out.println(row[n]);
    }

    static void build(int node, int lo, int hi, int[] row) {
        lazy[node] = 0;
        if (lo == hi) { tree[node] = row[lo]; return; }
        int mid = (lo + hi) / 2;
        build(2 * node, lo, mid, row);
        build(2 * node + 1, mid + 1, hi, row);
        tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]);
    }

    static void add(int node, int lo, int hi, int l, int r) {     // add 1 to every value in positions l .. r
        if (r < lo || hi < l) return;
        if (l <= lo && hi <= r) { tree[node]++; lazy[node]++; return; }
        int mid = (lo + hi) / 2;
        add(2 * node, lo, mid, l, r);
        add(2 * node + 1, mid + 1, hi, l, r);
        tree[node] = Math.max(tree[2 * node], tree[2 * node + 1]) + lazy[node];
    }

    static int query(int node, int lo, int hi, int l, int r) {    // largest value in positions l .. r
        if (r < lo || hi < l) return NEG;
        if (l <= lo && hi <= r) return tree[node];
        int mid = (lo + hi) / 2;
        return Math.max(query(2 * node, lo, mid, l, r), query(2 * node + 1, mid + 1, hi, l, r)) + lazy[node];
    }
}
