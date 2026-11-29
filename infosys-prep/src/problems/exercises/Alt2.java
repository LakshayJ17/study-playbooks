import java.util.*;

public class Main {
    // Another way: count how many exercises have each drain value, then walk the values from biggest to smallest (no sorting).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long energy = sc.nextLong();
        int n = sc.nextInt();
        int[] drain = new int[n];
        int top = 0;
        for (int i = 0; i < n; i++) { drain[i] = sc.nextInt(); top = Math.max(top, drain[i]); }

        int[] cnt = new int[top + 1];         // cnt[v] = how many exercises drain exactly v
        for (int d : drain) cnt[d]++;

        long count = 0;
        for (int v = top; v >= 1; v--) {      // strongest value first, no sorting needed
            long uses = 2L * cnt[v];          // each of these exercises can be done twice
            if (uses == 0) continue;
            long need = (energy + v - 1) / v; // uses of v that would finish the job (energy / v, rounded up)
            if (need <= uses) {
                System.out.println(count + need);
                return;
            }
            energy -= uses * v;               // not enough: use them all and move on
            count += uses;
        }
        System.out.println(-1);               // used everything twice and still not tired
    }
}
