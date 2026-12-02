import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;   // how many walls
        long[] heights = new long[n];            // the height of each wall, left to right
        for (int i = 0; i < n; i++) {
            in.nextToken();
            heights[i] = (long) in.nval;
        }

        int left = 0, right = n - 1;          // one pointer at each end
        long leftMax = 0, rightMax = 0;       // the tallest wall seen so far from each side
        long water = 0;                       // total water so far; can reach about 10^14, too big for int
        while (left < right) {
            if (heights[left] < heights[right]) {
                // the right side has a taller wall, so the left side decides the level at position left
                leftMax = Math.max(leftMax, heights[left]);
                water += leftMax - heights[left];
                left++;
            } else {
                // the left side is at least as tall, so the right side decides the level at position right
                rightMax = Math.max(rightMax, heights[right]);
                water += rightMax - heights[right];
                right--;
            }
        }
        System.out.println(water);
    }
}
