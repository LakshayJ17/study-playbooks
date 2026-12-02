/*
 * Minimum Platforms
 *
 * Input:
 *   line 1: n   (how many trains)
 *   line 2: arr[0] .. arr[n-1]  (arrivals)
 *   line 3: dep[0] .. dep[n-1]  (departures)
 *   (times are HHMM: 950 is 9:50)
 * Output:
 *   the fewest platforms so that no train
 *   waits (a train arriving in the minute
 *   another leaves needs its own platform)
 *
 * Limits: n <= 10^5, times from 0 to 2359
 *
 * Sample input:
 *   6
 *   900 940 950 1100 1500 1800
 *   910 1200 1120 1130 1900 2000
 * Sample output:
 *   3
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, int[] arr, int[] dep) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        int[] dep = new int[n];
        for (int i = 0; i < n; i++) {
            arr[i] = sc.nextInt();
        }
        for (int i = 0; i < n; i++) {
            dep[i] = sc.nextInt();
        }

        System.out.println(solve(n, arr, dep));
    }
}
