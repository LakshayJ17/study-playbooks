import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long energy = sc.nextLong();
        int n = sc.nextInt();
        Integer[] drain = new Integer[n];
        for (int i = 0; i < n; i++) drain[i] = sc.nextInt();

        // strongest exercises first: each one removes the most energy
        Arrays.sort(drain, Collections.reverseOrder());

        int count = 0;
        for (int d : drain) {
            for (int t = 0; t < 2; t++) {   // each exercise can be done at most twice (t = 0, then t = 1)
                energy -= d;
                count++;
                if (energy <= 0) {          // tired: done
                    System.out.println(count);
                    return;
                }
            }
        }
        System.out.println(-1);             // used everything twice and still not tired
    }
}
