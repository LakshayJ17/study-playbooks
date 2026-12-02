// Brute force: try every order of fights and keep the most wins.
import java.util.*;

public class Main {
    static long[] power, bonus;
    static boolean[] used;   // used[i] is true once monster i is beaten on this path

    // the most monsters we can still beat, starting with experience exp
    static int best(long exp) {
        int most = 0;
        for (int i = 0; i < power.length; i++) {
            if (!used[i] && exp >= power[i]) {    // we can beat monster i next
                used[i] = true;
                most = Math.max(most, 1 + best(exp + bonus[i]));
                used[i] = false;                  // undo the choice, so the next choice starts fresh
            }
        }
        return most;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long exp = sc.nextLong();
        power = new long[n];
        bonus = new long[n];
        for (int i = 0; i < n; i++) power[i] = sc.nextLong();
        for (int i = 0; i < n; i++) bonus[i] = sc.nextLong();
        used = new boolean[n];
        System.out.println(best(exp));
    }
}
