// Brute force: try every order of fights and keep the most wins.
import java.util.*;

public class Main {
    static long[] powers, bonuses;
    static boolean[] used;   // used[i] is true once monster i is beaten on this path

    // the most monsters we can still beat, starting with this experience
    static int mostWins(long experience) {
        int most = 0;
        for (int i = 0; i < powers.length; i++) {
            if (!used[i] && experience >= powers[i]) {   // we can beat monster i next
                used[i] = true;
                most = Math.max(most, 1 + mostWins(experience + bonuses[i]));
                used[i] = false;                         // undo the choice, so the next choice starts fresh
            }
        }
        return most;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many monsters
        long experience = sc.nextLong();
        powers = new long[n];
        bonuses = new long[n];
        for (int i = 0; i < n; i++) powers[i] = sc.nextLong();
        for (int i = 0; i < n; i++) bonuses[i] = sc.nextLong();
        used = new boolean[n];
        System.out.println(mostWins(experience));
    }
}
