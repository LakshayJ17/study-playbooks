import java.util.*;

public class Main {
    // Another way: keep the drains in a max-heap and take the strongest one out each time, instead of sorting them all.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long energy = sc.nextLong();
        int n = sc.nextInt();
        // reverseOrder: the biggest value comes out first
        PriorityQueue<Integer> heap = new PriorityQueue<>(Collections.reverseOrder());
        for (int i = 0; i < n; i++) heap.add(sc.nextInt());

        int count = 0;
        while (!heap.isEmpty()) {
            int d = heap.poll();              // the strongest exercise that is left
            for (int t = 0; t < 2; t++) {     // each exercise can be done at most twice
                energy -= d;
                count++;
                if (energy <= 0) {            // tired: done
                    System.out.println(count);
                    return;
                }
            }
        }
        System.out.println(-1);               // used everything twice and still not tired
    }
}
