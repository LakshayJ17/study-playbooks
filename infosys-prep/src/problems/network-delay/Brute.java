// Brute force: follow every route out of src and keep the fastest arrival at each node.
import java.util.*;

public class Main {
    static List<List<int[]>> adj = new ArrayList<>();   // adj.get(u) = list of {v, w}: a cable from u to v that takes w time
    static boolean[] visited;                           // visited[v]: v is already on the current route
    static long[] dist;                                 // dist[v] = the fastest arrival at v found so far

    // follow every route out of u that does not visit a node twice
    static void walk(int u, long time) {
        for (int[] edge : adj.get(u)) {
            int v = edge[0], w = edge[1];
            if (!visited[v]) {
                if (time + w < dist[v]) dist[v] = time + w;   // a faster arrival at v
                visited[v] = true;
                walk(v, time + w);
                visited[v] = false;                           // step back, so other routes may pass through v
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), src = sc.nextInt();
        for (int u = 0; u <= n; u++) adj.add(new ArrayList<>());   // nodes are 1..n
        for (int e = 0; e < m; e++) {
            int u = sc.nextInt(), v = sc.nextInt(), w = sc.nextInt();
            adj.get(u).add(new int[]{v, w});
        }

        final long INF = 1_000_000_000_000_000_000L;   // "not reached yet"
        dist = new long[n + 1];
        Arrays.fill(dist, INF);
        dist[src] = 0;
        visited = new boolean[n + 1];
        visited[src] = true;
        walk(src, 0);

        long ans = 0;                                  // the signal is everywhere when the LAST node gets it
        for (int v = 1; v <= n; v++) ans = Math.max(ans, dist[v]);
        System.out.println(ans < INF ? ans : -1);
    }
}
