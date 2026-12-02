// Brute force: from every start day, walk right while cancellations last
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many days (numbered 1 to n)
        int m = sc.nextInt();                  // how many busy days are listed
        int cancels = sc.nextInt();            // how many busy days we may cancel (at most)
        int[] days = new int[m];               // the busy days, as given (any order, may repeat)
        for (int i = 0; i < m; i++) {
            days[i] = sc.nextInt();
        }

        boolean[] isBusy = new boolean[n + 1];      // isBusy[day] is true when that day is busy
        for (int day : days) isBusy[day] = true;

        int best = 0;
        for (int start = 1; start <= n; start++) {
            int used = 0;                           // cancellations used in this run
            int end = start;                        // the run is days start .. end - 1
            while (end <= n) {
                if (isBusy[end]) {
                    if (used == cancels) break;     // no cancellations left: the run stops here
                    used++;                         // cancel this busy day
                }
                end++;
            }
            best = Math.max(best, end - start);
        }

        System.out.println(best);
    }
}
