import java.util.*;

public class Main {
    // Another way: times are HHMM numbers from 0 to 2359, so keep one box per time and do a running total (a difference array).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n], dep = new int[n];
        for (int i = 0; i < n; i++) { arr[i] = sc.nextInt(); }
        for (int i = 0; i < n; i++) { dep[i] = sc.nextInt(); }

        int[] change = new int[2361];      // change[t] = how the number of trains changes at time t
        for (int i = 0; i < n; i++) {
            change[arr[i]]++;              // from arr[i] the train holds a platform
            change[dep[i] + 1]--;          // it still holds it at dep[i]; the platform is free from dep[i] + 1
        }

        int platforms = 0, best = 0;
        for (int t = 0; t < 2360; t++) {   // walk the day from time 0 to 2359
            platforms += change[t];        // trains at the station at time t
            best = Math.max(best, platforms);
        }
        System.out.println(best);
    }
}
