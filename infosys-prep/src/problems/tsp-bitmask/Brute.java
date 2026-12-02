// Brute force: try every order of the cities 1 to n - 1, starting and ending at city 0
import java.util.*;

public class Main {
    static int n;
    static long[][] cost;               // cost[i][j] = travel from city i to city j
    static boolean[] visited;
    static long best = Long.MAX_VALUE;

    // standing at city i, `count` cities visited so far, `total` spent so far
    static void go(int i, int count, long total) {
        if (count == n) {
            best = Math.min(best, total + cost[i][0]);   // every city visited: go home
            return;
        }
        for (int j = 0; j < n; j++) {                    // try every unvisited city as the next stop
            if (visited[j]) continue;
            visited[j] = true;
            go(j, count + 1, total + cost[i][j]);
            visited[j] = false;                          // undo, so the next choice starts fresh
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        cost = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) cost[i][j] = sc.nextLong();
        visited = new boolean[n];
        visited[0] = true;                               // the trip starts at city 0
        go(0, 1, 0);
        System.out.println(best);
    }
}
