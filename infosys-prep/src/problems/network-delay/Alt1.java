import java.util.*;

public class Main {
    // Another way: Bellman-Ford. Try every cable again and again until no time gets better (at most n - 1 rounds).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), source = sc.nextInt();   // n computers (1..n), m cables, the signal starts at source
        int[][] cables = new int[m][3];                // every cable as {sender, receiver, delay}
        for (int i = 0; i < m; i++) {
            cables[i][0] = sc.nextInt();
            cables[i][1] = sc.nextInt();
            cables[i][2] = sc.nextInt();
        }

        final long INF = 1_000_000_000_000_000_000L;   // means "not reached yet"
        long[] arrival = new long[n + 1];
        Arrays.fill(arrival, INF);
        arrival[source] = 0;
        // a fastest route uses at most n - 1 cables, so n - 1 rounds are always enough
        for (int round = 0; round < n - 1; round++) {
            boolean changed = false;
            for (int[] cable : cables) {               // try every cable once per round
                int sender = cable[0], receiver = cable[1], delay = cable[2];
                if (arrival[sender] + delay < arrival[receiver]) {   // (a computer at INF never improves anything: INF + delay is huge)
                    arrival[receiver] = arrival[sender] + delay;
                    changed = true;
                }
            }
            if (!changed) break;                       // a whole round with no change: every arrival time is final
        }

        long last = 0;
        for (int node = 1; node <= n; node++) last = Math.max(last, arrival[node]);
        System.out.println(last < INF ? last : -1);
    }
}
