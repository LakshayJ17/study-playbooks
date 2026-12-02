/*
 * Minimum Exercises to Get Tired
 *
 * Input:
 *   line 1: energy n   (starting energy,
 *           n exercises)
 *   line 2: n numbers drain[0] ..
 *           drain[n-1]   (energy each
 *           exercise removes)
 * Output:
 *   the fewest exercises to reach energy
 *   0 or less, doing each one at most
 *   2 times, or -1
 *
 * Limits: all values from 1 to 10^5
 *
 * Sample input:
 *   6 2
 *   1 2
 * Sample output:
 *   4
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(long energy, int n, int[] drain) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long energy = sc.nextLong();
        int n = sc.nextInt();
        int[] drain = new int[n];
        for (int i = 0; i < n; i++) {
            drain[i] = sc.nextInt();
        }

        System.out.println(solve(energy, n, drain));
    }
}
