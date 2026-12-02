import java.util.*;

public class Main {
    // Another way: breadth-first search over positions; each position enters the queue once, so fewest[j] is the fewest jumps.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many positions
        int[] maxJump = new int[n];
        for (int i = 0; i < n; i++) maxJump[i] = sc.nextInt();

        int[] fewest = new int[n];          // fewest[j] = fewest jumps to reach position j (-1 = not reached yet)
        Arrays.fill(fewest, -1);
        fewest[0] = 0;
        ArrayDeque<Integer> queue = new ArrayDeque<>();   // positions in the order they were reached
        queue.add(0);
        int reach = 0;                      // every position up to reach has already been put in the queue
        while (!queue.isEmpty()) {
            int i = queue.poll();
            int last = Math.min(n - 1, i + maxJump[i]);   // the farthest position one jump from i can land on
            for (int j = reach + 1; j <= last; j++) {     // only positions nobody has reached yet
                fewest[j] = fewest[i] + 1;
                queue.add(j);
            }
            reach = Math.max(reach, last);
        }

        System.out.println(fewest[n - 1]);
    }
}
