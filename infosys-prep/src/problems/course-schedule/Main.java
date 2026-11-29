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
        int n = nextInt(), m = nextInt();
        List<List<Integer>> adj = new ArrayList<>();   // adj.get(u) = the courses that need u first
        for (int u = 0; u < n; u++) adj.add(new ArrayList<>());
        int[] indeg = new int[n];                      // indeg[v] = prerequisites of v that are not finished yet
        for (int e = 0; e < m; e++) {
            int u = nextInt(), v = nextInt();
            adj.get(u).add(v);                         // u must come before v
            indeg[v]++;
        }

        // round 1: every course with no prerequisite at all
        List<Integer> ready = new ArrayList<>();
        for (int v = 0; v < n; v++) if (indeg[v] == 0) ready.add(v);
        List<Integer> order = new ArrayList<>();
        while (!ready.isEmpty()) {
            Collections.sort(ready);                   // inside one round, smaller numbers first
            List<Integer> nextReady = new ArrayList<>();
            for (int u : ready) {
                order.add(u);                          // finish course u
                for (int v : adj.get(u)) {
                    indeg[v]--;                        // one prerequisite of v is now done
                    if (indeg[v] == 0) nextReady.add(v);   // all of v's prerequisites are done: next round
                }
            }
            ready = nextReady;
        }

        if (order.size() == n) {
            StringBuilder sb = new StringBuilder("Yes\n");
            for (int t = 0; t < n; t++) sb.append(t > 0 ? " " : "").append(order.get(t));
            System.out.println(sb);
        } else {
            System.out.println("No");                  // the missing courses sit in a cycle, or wait for one
        }
    }
}
