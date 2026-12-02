// Brute force: for removed = 0, 1, 2, ... play the whole battle fight by fight.
import java.util.*;

public class Main {
    // play the battle against villains[removed..n-1], fight by fight, exactly as the rules say
    static boolean heroesWin(long m, long health, long[] villains, int removed) {
        long[] line = Arrays.copyOfRange(villains, removed, villains.length);   // a copy: fights change health
        int i = 0;                          // position of the villain fighting now
        long heroesLeft = m;
        long heroHealth = health;           // health of the hero fighting now
        while (i < line.length && heroesLeft > 0) {
            if (heroHealth > line[i]) {             // villain dies, hero keeps the rest
                heroHealth -= line[i];
                i++;
            } else if (heroHealth < line[i]) {      // hero dies, villain keeps the rest
                line[i] -= heroHealth;
                heroesLeft--;
                heroHealth = health;                // the next hero steps in
            } else {                                // equal: both die
                i++;
                heroesLeft--;
                heroHealth = health;
            }
        }
        return i == line.length;            // win if every villain is dead
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();               // how many villains
        long m = sc.nextLong();             // how many heroes
        long health = sc.nextLong();        // each hero's health
        long[] villains = new long[n];
        for (int i = 0; i < n; i++) villains[i] = sc.nextLong();

        // try 0, 1, 2, ... removals from the front; the first that wins is the answer
        for (int removed = 0; removed <= n; removed++) {
            if (heroesWin(m, health, villains, removed)) {
                System.out.println(removed);
                return;
            }
        }
    }
}
