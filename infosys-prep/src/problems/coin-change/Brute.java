// Brute force: try every number of copies of each coin and keep the mix with the fewest coins.
import java.util.*;

public class Main {
    static int n;
    static int[] coins;

    // the fewest coins that make exactly 'left' using coins[i], coins[i + 1], ... (-1 if impossible)
    static int fewestFrom(int i, int left) {
        if (i == n) return left == 0 ? 0 : -1;
        int best = -1;
        for (int copies = 0; copies <= left / coins[i]; copies++) {   // take 0, 1, 2, ... copies of coins[i]
            int rest = fewestFrom(i + 1, left - copies * coins[i]);
            if (rest != -1 && (best == -1 || copies + rest < best)) {
                best = copies + rest;                                 // a mix with fewer coins than before
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        int amount = sc.nextInt();
        coins = new int[n];
        for (int i = 0; i < n; i++) {
            coins[i] = sc.nextInt();
        }

        System.out.println(fewestFrom(0, amount));
    }
}
