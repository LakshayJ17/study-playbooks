import java.util.*;

public class Main {
    // Another way: a stack of falling walls; each taller wall closes a dip, and we add the water one flat layer at a time.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) { h[i] = sc.nextLong(); }

        ArrayDeque<Integer> stack = new ArrayDeque<>();   // indexes of walls still waiting for a taller wall on their right (heights go down)
        long water = 0;   // can reach about 10^14, too big for int
        for (int i = 0; i < n; i++) {
            // wall i is taller than the top of the stack: it closes a dip, fill it one layer at a time
            while (!stack.isEmpty() && h[i] > h[stack.peek()]) {
                int bottom = stack.pop();                       // the floor of this layer
                if (stack.isEmpty()) break;                     // no wall on the left: the water spills out
                int left = stack.peek();                        // the wall on the left of the dip
                long width = i - left - 1;                      // spots between the two walls
                long level = Math.min(h[left], h[i]) - h[bottom];   // how tall this layer of water is
                water += width * level;
            }
            stack.push(i);
        }
        System.out.println(water);
    }
}
