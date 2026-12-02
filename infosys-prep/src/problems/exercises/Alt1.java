import java.util.*;

public class Main {
    // Another way: keep the drains in a max-heap and take the strongest one out each time, instead of sorting them all.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long energy = sc.nextLong();
        int n = sc.nextInt();
        int[] drains = new int[n];
        for (int i = 0; i < n; i++) {
            drains[i] = sc.nextInt();
        }

        // reverseOrder: the biggest value comes out first
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (int drain : drains) heap.add(drain);

        int count = 0;
        while (!heap.isEmpty() && energy > 0) {
            int drain = heap.poll();              // the strongest exercise that is left
            for (int use = 0; use < 2; use++) {   // each exercise can be done at most twice
                if (energy > 0) {                 // not tired yet: do it once more
                    energy -= drain;
                    count++;
                }
            }
        }
        System.out.println(energy <= 0 ? count : -1);   // -1: used everything twice and still not tired
    }
}
