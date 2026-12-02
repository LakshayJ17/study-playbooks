import java.util.*;

public class Main {
    // Another way: a stack of falling walls; each taller wall closes a dip, and we add the water one flat layer at a time.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                 // how many walls
        long[] heights = new long[n];         // the height of each wall, left to right
        for (int i = 0; i < n; i++) {
            heights[i] = sc.nextLong();
        }

        ArrayDeque<Integer> stack = new ArrayDeque<>();   // positions of walls still waiting for a taller wall on their right
        long water = 0;   // can reach about 10^14, too big for int
        for (int i = 0; i < n; i++) {
            // wall i is taller than the wall on top of the stack: it closes a dip, fill it one layer at a time
            while (!stack.isEmpty() && heights[i] > heights[stack.peek()]) {
                int bottom = stack.pop();                       // the floor of this layer
                if (stack.isEmpty()) break;                     // no wall on the left: the water spills out
                int left = stack.peek();                        // the wall on the left of the dip
                long width = i - left - 1;                      // positions between the two walls
                long level = Math.min(heights[left], heights[i]) - heights[bottom];   // how tall this layer of water is
                water += width * level;
            }
            stack.push(i);
        }
        System.out.println(water);
    }
}
