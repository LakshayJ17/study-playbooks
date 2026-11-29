import java.util.*;

public class Main {
    // Another way: Bellman-Ford. Try every cable again and again until no time gets better (at most n - 1 rounds).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), src = sc.nextInt();
        int[][] edges = new int[m][];                  // every cable as {u, v, w}; nodes are 1..n
        for (int e = 0; e < m; e++) edges[e] = new int[]{sc.nextInt(), sc.nextInt(), sc.nextInt()};

        final long INF = 1_000_000_000_000_000_000L;   // "not reached yet"
        long[] dist = new long[n + 1];
        Arrays.fill(dist, INF);
        dist[src] = 0;
        // a fastest route uses at most n - 1 cables, so n - 1 rounds are always enough
        for (int round = 0; round < n - 1; round++) {
            boolean changed = false;
            for (int[] edge : edges) {                 // try every cable once per round
                int u = edge[0], v = edge[1], w = edge[2];
                if (dist[u] + w < dist[v]) {           // (a node at INF can never improve anything, since INF + w is huge)
                    dist[v] = dist[u] + w;
                    changed = true;
                }
            }
            if (!changed) break;                       // a whole round with no change: every dist is final
        }

        long ans = 0;
        for (int v = 1; v <= n; v++) ans = Math.max(ans, dist[v]);
        System.out.println(ans < INF ? ans : -1);
    }
}
