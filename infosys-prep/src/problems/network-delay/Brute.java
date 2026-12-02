// Brute force: follow every route out of source and keep the fastest arrival at each computer.
import java.util.*;

public class Main {
    static List<List<int[]>> cables = new ArrayList<>();   // cables.get(sender) = list of {receiver, delay}
    static boolean[] onRoute;                              // onRoute[node]: node is already on the current route
    static long[] arrival;                                 // arrival[node] = the fastest arrival at node found so far

    // follow every route out of node that does not visit a computer twice
    static void walk(int node, long time) {
        for (int[] cable : cables.get(node)) {
            int receiver = cable[0], delay = cable[1];
            if (!onRoute[receiver]) {
                if (time + delay < arrival[receiver]) arrival[receiver] = time + delay;   // a faster arrival at receiver
                onRoute[receiver] = true;
                walk(receiver, time + delay);
                onRoute[receiver] = false;                 // step back, so other routes may pass through it
            }
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), source = sc.nextInt();   // n computers (1..n), m cables, the signal starts at source
        int[][] lines = new int[m][3];                     // each cable as {sender, receiver, delay}
        for (int i = 0; i < m; i++) {
            lines[i][0] = sc.nextInt();
            lines[i][1] = sc.nextInt();
            lines[i][2] = sc.nextInt();
        }
        for (int node = 0; node <= n; node++) cables.add(new ArrayList<>());
        for (int[] line : lines) cables.get(line[0]).add(new int[]{line[1], line[2]});

        final long INF = 1_000_000_000_000_000_000L;       // means "not reached yet"
        arrival = new long[n + 1];
        Arrays.fill(arrival, INF);
        arrival[source] = 0;
        onRoute = new boolean[n + 1];
        onRoute[source] = true;
        walk(source, 0);

        long last = 0;                                     // every computer has the signal when the LAST one gets it
        for (int node = 1; node <= n; node++) last = Math.max(last, arrival[node]);
        System.out.println(last < INF ? last : -1);
    }
}
