import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long m = sc.nextLong();
        long h = sc.nextLong();
        long[] villains = new long[n];
        long remaining = 0;
        for (int i = 0; i < n; i++) {
            villains[i] = sc.nextLong();
            remaining += villains[i];
        }

        // total health of all heroes together (can reach 2 * 10^14, so long)
        long heroTotal = m * h;

        // every fight takes the same amount from both sides,
        // so the heroes lose exactly sum(villains) health in total.
        int removed = 0;
        while (remaining > heroTotal) {        // too strong: drop the front villain
            remaining -= villains[removed];
            removed++;
        }
        System.out.println(removed);
    }
}
