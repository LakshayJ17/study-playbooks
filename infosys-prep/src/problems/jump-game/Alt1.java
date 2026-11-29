import java.util.*;

public class Main {
    // Another way: breadth-first search over places; each place enters the queue once, so dist[j] is the fewest jumps.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int[] dist = new int[n];            // dist[j] = fewest jumps to reach place j (-1 = not reached yet)
        Arrays.fill(dist, -1);
        dist[0] = 0;
        ArrayDeque<Integer> queue = new ArrayDeque<>();   // places in the order they were reached
        queue.add(0);
        int reach = 0;                      // every place up to reach has already been put in the queue
        while (!queue.isEmpty()) {
            int i = queue.poll();
            int last = Math.min(n - 1, i + a[i]);         // the farthest place one jump from i can land on
            for (int j = reach + 1; j <= last; j++) {     // only places nobody has reached yet
                dist[j] = dist[i] + 1;
                queue.add(j);
            }
            reach = Math.max(reach, last);
        }

        System.out.println(dist[n - 1]);
    }
}
