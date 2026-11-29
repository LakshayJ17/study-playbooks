import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static int nextInt() throws IOException {
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // move on to the next line
        return Integer.parseInt(st.nextToken());
    }

    public static void main(String[] args) throws IOException {
        int n = nextInt(), m = nextInt(), src = nextInt();
        List<List<int[]>> adj = new ArrayList<>();   // adj.get(u) = list of {v, w}: a cable from u to v that takes w time
        for (int u = 0; u <= n; u++) adj.add(new ArrayList<>());   // nodes are 1..n
        for (int e = 0; e < m; e++) {
            int u = nextInt(), v = nextInt(), w = nextInt();
            adj.get(u).add(new int[]{v, w});
        }

        final long INF = 1_000_000_000_000_000_000L;   // "not reached yet"
        long[] dist = new long[n + 1];                 // dist[v] = the earliest time we know the signal can reach v
        Arrays.fill(dist, INF);
        dist[src] = 0;
        // {time, node} pairs; the smallest time comes out first
        PriorityQueue<long[]> heap = new PriorityQueue<>((x, y) -> Long.compare(x[0], y[0]));
        heap.add(new long[]{0, src});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long d = top[0];
            int u = (int) top[1];
            if (d > dist[u]) continue;                 // an old entry: u was already reached faster
            for (int[] edge : adj.get(u)) {
                int v = edge[0], w = edge[1];
                if (d + w < dist[v]) {                 // going through u reaches v sooner
                    dist[v] = d + w;
                    heap.add(new long[]{dist[v], v});
                }
            }
        }

        long ans = 0;                                  // the signal is everywhere when the LAST node gets it
        for (int v = 1; v <= n; v++) ans = Math.max(ans, dist[v]);
        System.out.println(ans < INF ? ans : -1);
    }
}
