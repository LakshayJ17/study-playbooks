// Brute force: best[i] = fewest jumps to place i; from each reached place try every jump length.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        final int INF = Integer.MAX_VALUE;
        int[] best = new int[n];            // best[i] = fewest jumps to reach place i (INF = not reached)
        Arrays.fill(best, INF);
        best[0] = 0;
        for (int i = 0; i < n; i++) {                   // places from left to right
            if (best[i] == INF) continue;               // place i cannot be reached, so we cannot jump from it
            for (int step = 1; step <= a[i]; step++) {  // try every jump length from place i
                int j = i + step;
                if (j >= n) break;
                best[j] = Math.min(best[j], best[i] + 1);
            }
        }
        System.out.println(best[n - 1] == INF ? -1 : best[n - 1]);
    }
}
