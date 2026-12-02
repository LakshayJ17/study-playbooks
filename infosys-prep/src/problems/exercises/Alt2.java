import java.util.*;

public class Main {
    // Another way: count how many exercises have each drain value, then walk the values from biggest to smallest (no sorting).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long energy = sc.nextLong();
        int n = sc.nextInt();
        int[] drains = new int[n];
        int strongest = 0;
        for (int i = 0; i < n; i++) {
            drains[i] = sc.nextInt();
            strongest = Math.max(strongest, drains[i]);
        }

        int[] howMany = new int[strongest + 1];   // howMany[value] = how many exercises drain exactly value
        for (int drain : drains) howMany[drain]++;

        long count = 0;
        for (int value = strongest; value >= 1; value--) {   // strongest value first, no sorting needed
            long uses = 2L * howMany[value];      // each of these exercises can be done twice
            if (uses == 0) continue;
            long enough = (energy + value - 1) / value;   // uses of this value that would finish the job (rounded up)
            if (enough <= uses) {
                System.out.println(count + enough);       // tired part-way through this value
                return;
            }
            energy -= uses * value;               // not enough: use them all and move on
            count += uses;
        }
        System.out.println(-1);                   // used everything twice and still not tired
    }
}
