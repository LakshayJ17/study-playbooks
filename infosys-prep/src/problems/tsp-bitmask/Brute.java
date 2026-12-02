// Brute force: try every order of the cities 1 to n - 1, starting and ending at city 0
import java.util.*;

public class Main {
    static int n;                       // how many cities
    static long[][] cost;               // cost[i][j] = travel from city i to city j
    static boolean[] visited;

    // standing at city i, `count` cities visited so far, `total` spent so far.
    // Returns the cheapest full round trip that continues from here.
    static long tour(int i, int count, long total) {
        if (count == n) return total + cost[i][0];       // every city visited: go home
        long best = Long.MAX_VALUE;
        for (int j = 0; j < n; j++) {                    // try every unvisited city j as the next stop
            if (visited[j]) continue;
            visited[j] = true;
            best = Math.min(best, tour(j, count + 1, total + cost[i][j]));
            visited[j] = false;                          // undo, so the next choice starts fresh
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        cost = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cost[i][j] = sc.nextLong();
        visited = new boolean[n];
        visited[0] = true;                               // the trip starts at city 0
        System.out.println(tour(0, 1, 0));
    }
}
