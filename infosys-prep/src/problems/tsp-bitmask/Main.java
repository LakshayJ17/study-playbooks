import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static long nextLong() throws IOException {
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // move on to the next line
        return Long.parseLong(st.nextToken());
    }

    public static void main(String[] args) throws IOException {
        int n = (int) nextLong();                // how many cities
        long[][] cost = new long[n][n];          // cost[i][j] = travel from city i to city j
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cost[i][j] = nextLong();

        final long INF = Long.MAX_VALUE / 4;     // a huge number that means "not reached yet"
        int full = (1 << n) - 1;                 // the mask with every city visited (n ones in binary)
        // cheapest[mask][i] = cheapest way to start at city 0, visit exactly the cities in mask, and stand at city i
        long[][] cheapest = new long[1 << n][n];
        for (long[] row : cheapest) Arrays.fill(row, INF);
        cheapest[1][0] = 0;                      // only city 0 visited (mask 1 = bit 0), standing on it
        for (int mask = 1; mask < (1 << n); mask++) {   // every next mask is bigger, so it is filled later
            if ((mask & 1) == 0) continue;       // every trip starts at city 0, so bit 0 must be set
            for (int i = 0; i < n; i++) {
                long spent = cheapest[mask][i];
                if (spent == INF) continue;      // we can never stand at city i with exactly these cities visited
                for (int j = 0; j < n; j++) {
                    if ((mask & (1 << j)) != 0) continue;   // city j is already visited
                    int nextMask = mask | (1 << j);         // the same cities, plus city j
                    if (spent + cost[i][j] < cheapest[nextMask][j]) cheapest[nextMask][j] = spent + cost[i][j];
                }
            }
        }

        // all cities visited, standing at some city i: add the trip home to city 0
        long best = INF;
        for (int i = 0; i < n; i++) best = Math.min(best, cheapest[full][i] + cost[i][0]);
        System.out.println(best);
    }
}
