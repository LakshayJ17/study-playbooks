// Brute force: try doing every exercise 0, 1 or 2 times (all 3^n plans) and keep the fewest that makes you tired.
import java.util.*;

public class Main {
    static int n;
    static long[] drains;

    // fewest uses of drains[i], drains[i + 1], ... that bring energy to 0 or less (-1 if impossible)
    static int fewest(int i, long energy) {
        if (i == n) return energy <= 0 ? 0 : -1;          // tired at the end of this plan, or not
        int best = -1;
        for (int times = 0; times <= 2; times++) {        // do exercise i 0, 1 or 2 times
            int rest = fewest(i + 1, energy - times * drains[i]);
            if (rest != -1 && (best == -1 || times + rest < best)) {
                best = times + rest;                      // a plan with fewer exercises than before
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long energy = sc.nextLong();
        n = sc.nextInt();
        drains = new long[n];
        for (int i = 0; i < n; i++) {
            drains[i] = sc.nextLong();
        }

        System.out.println(fewest(0, energy));
    }
}
