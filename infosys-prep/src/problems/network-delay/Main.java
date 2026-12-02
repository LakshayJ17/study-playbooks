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
        int n = nextInt(), m = nextInt(), source = nextInt();   // n computers (1..n), m cables, the signal starts at source
        int[][] lines = new int[m][3];                 // each cable as {sender, receiver, delay}
        for (int i = 0; i < m; i++) {
            lines[i][0] = nextInt();
            lines[i][1] = nextInt();
            lines[i][2] = nextInt();
        }

        // cables.get(sender) = list of {receiver, delay}: a one-way cable that takes delay time
        List<List<int[]>> cables = new ArrayList<>();
        for (int node = 0; node <= n; node++) cables.add(new ArrayList<>());
        for (int[] line : lines) cables.get(line[0]).add(new int[]{line[1], line[2]});

        final long INF = 1_000_000_000_000_000_000L;   // means "not reached yet"
        long[] arrival = new long[n + 1];              // arrival[node] = the earliest time we know the signal can reach node
        Arrays.fill(arrival, INF);
        arrival[source] = 0;
        // {time, node} pairs; the smallest time comes out first
        PriorityQueue<long[]> heap = new PriorityQueue<>(Comparator.comparingLong(entry -> entry[0]));
        heap.add(new long[]{0, source});
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            long time = top[0];
            int node = (int) top[1];
            if (time > arrival[node]) continue;        // an old entry: node was already reached sooner
            for (int[] cable : cables.get(node)) {
                int receiver = cable[0], delay = cable[1];
                if (time + delay < arrival[receiver]) {   // going through node reaches receiver sooner
                    arrival[receiver] = time + delay;
                    heap.add(new long[]{arrival[receiver], receiver});
                }
            }
        }

        long last = 0;                                 // every computer has the signal when the LAST one gets it
        for (int node = 1; node <= n; node++) last = Math.max(last, arrival[node]);
        System.out.println(last < INF ? last : -1);
    }
}
