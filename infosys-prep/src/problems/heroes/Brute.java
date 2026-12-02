// Brute force: for removed = 0, 1, 2, ... play the whole battle fight by fight.
import java.util.*;

public class Main {
    // play the battle against villains[removed..n-1], fight by fight, exactly as the rules say
    static boolean heroesWin(long m, long h, long[] villains, int removed) {
        long[] line = Arrays.copyOfRange(villains, removed, villains.length);   // a copy: fights change health
        int i = 0;                  // the villain fighting now
        long heroesLeft = m;
        long hp = h;                // health of the hero fighting now
        while (i < line.length && heroesLeft > 0) {
            if (hp > line[i]) {             // villain dies, hero keeps the rest
                hp -= line[i];
                i++;
            } else if (hp < line[i]) {      // hero dies, villain keeps the rest
                line[i] -= hp;
                heroesLeft--;
                hp = h;
            } else {                        // equal: both die
                i++;
                heroesLeft--;
                hp = h;
            }
        }
        return i == line.length;            // win if every villain is dead
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long m = sc.nextLong();
        long h = sc.nextLong();
        long[] villains = new long[n];
        for (int i = 0; i < n; i++) villains[i] = sc.nextLong();

        // try 0, 1, 2, ... removals from the front; the first that wins is the answer
        for (int removed = 0; removed <= n; removed++) {
            if (heroesWin(m, h, villains, removed)) {
                System.out.println(removed);
                return;
            }
        }
    }
}
