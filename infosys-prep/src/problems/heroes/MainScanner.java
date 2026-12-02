import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many villains
        long m = sc.nextLong();                // how many heroes
        long health = sc.nextLong();           // each hero's health
        long[] villains = new long[n];         // the health of each villain, front of the line first
        for (int i = 0; i < n; i++) {
            villains[i] = sc.nextLong();
        }

        // total health of all heroes together (can reach 2 * 10^14, so long)
        long heroTotal = m * health;

        // Every fight takes the same amount from both sides,
        // so the heroes lose exactly sum(villains) health in total.
        long remaining = 0;                    // total health of the villains still in the line
        for (long villain : villains) {
            remaining += villain;
        }
        int removed = 0;                       // how many villains we took from the front
        while (remaining > heroTotal) {        // too strong: remove the front villain
            remaining -= villains[removed];
            removed++;
        }
        System.out.println(removed);
    }
}
