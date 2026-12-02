// Brute force: from every start day, walk right while cancellations last
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt(), k = sc.nextInt();
        boolean[] isBusy = new boolean[n + 1];      // isBusy[d] is true when day d has an obligation
        for (int i = 0; i < m; i++) isBusy[sc.nextInt()] = true;

        int best = 0;
        for (int start = 1; start <= n; start++) {
            int used = 0;                           // cancellations used in this run
            int end = start;                        // the run is days start .. end - 1
            while (end <= n) {
                if (isBusy[end]) {
                    if (used == k) break;           // no cancellations left: the run stops here
                    used++;                         // cancel this obligation
                }
                end++;
            }
            best = Math.max(best, end - start);
        }

        System.out.println(best);
    }
}
