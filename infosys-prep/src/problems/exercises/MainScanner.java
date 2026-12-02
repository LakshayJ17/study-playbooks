import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long energy = sc.nextLong();              // starting energy
        int n = sc.nextInt();                     // how many exercises
        Integer[] drains = new Integer[n];        // drains[i] = the energy exercise i removes
        for (int i = 0; i < n; i++) {
            drains[i] = sc.nextInt();
        }

        // strongest exercises first: each one removes the most energy
        Arrays.sort(drains, Collections.reverseOrder());

        int count = 0;                            // exercises done so far
        for (int drain : drains) {
            for (int use = 0; use < 2; use++) {   // each exercise can be done at most twice
                if (energy > 0) {                 // not tired yet: do it once more
                    energy -= drain;
                    count++;
                }
            }
        }

        if (energy <= 0) {
            System.out.println(count);            // tired after 'count' exercises
        } else {
            System.out.println(-1);               // used everything twice and still not tired
        }
    }
}
