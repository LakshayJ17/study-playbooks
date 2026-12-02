// Brute force: try every count (0, 1, 2, ... copies) of each coin and keep the mix with the fewest coins.
import java.util.*;

public class Main {
    static int n;
    static int[] coins;

    // fewest coins that make exactly left using coins[i], coins[i + 1], ... (-1 if impossible)
    static int fewest(int i, int left) {
        if (i == n) return left == 0 ? 0 : -1;
        int best = -1;
        for (int times = 0; times <= left / coins[i]; times++) {     // take 0, 1, 2, ... copies of coins[i]
            int rest = fewest(i + 1, left - times * coins[i]);
            if (rest != -1 && (best == -1 || times + rest < best)) {
                best = times + rest;                                  // a mix with fewer coins than before
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        int amount = sc.nextInt();
        coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();

        System.out.println(fewest(0, amount));
    }
}
