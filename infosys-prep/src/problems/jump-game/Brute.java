// Brute force: fewest[i] = fewest jumps to position i; from each reached position try every jump length.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many positions
        int[] maxJump = new int[n];
        for (int i = 0; i < n; i++) maxJump[i] = sc.nextInt();

        final int INF = Integer.MAX_VALUE;  // a value meaning "not reached yet"
        int[] fewest = new int[n];          // fewest[i] = fewest jumps to reach position i
        Arrays.fill(fewest, INF);
        fewest[0] = 0;
        for (int i = 0; i < n; i++) {                       // positions from left to right
            if (fewest[i] == INF) continue;                 // position i cannot be reached, so we cannot jump from it
            for (int step = 1; step <= maxJump[i]; step++) {   // try every jump length from position i
                int j = i + step;                           // the position we land on
                if (j >= n) break;
                fewest[j] = Math.min(fewest[j], fewest[i] + 1);
            }
        }
        System.out.println(fewest[n - 1] == INF ? -1 : fewest[n - 1]);
    }
}
