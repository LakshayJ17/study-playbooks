import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;   // how many bars
        long[] heights = new long[n];            // long, so heights[i] * width cannot overflow
        for (int i = 0; i < n; i++) { in.nextToken(); heights[i] = (long) in.nval; }

        // left[i] = position of the nearest SHORTER bar on the left of bar i (-1 if none)
        int[] left = new int[n];
        ArrayDeque<Integer> stack = new ArrayDeque<>();   // positions; heights grow bottom to top
        for (int i = 0; i < n; i++) {
            // a bar that is not shorter than heights[i] can never stop bar i, or any bar after it
            while (!stack.isEmpty() && heights[stack.peek()] >= heights[i]) stack.pop();
            left[i] = stack.isEmpty() ? -1 : stack.peek();    // the top is the nearest shorter bar
            stack.push(i);
        }

        // right[i] = position of the nearest SHORTER bar on the right of bar i (n if none)
        int[] right = new int[n];
        stack.clear();
        for (int i = n - 1; i >= 0; i--) {                   // the same walk, from the right end
            while (!stack.isEmpty() && heights[stack.peek()] >= heights[i]) stack.pop();
            right[i] = stack.isEmpty() ? n : stack.peek();
            stack.push(i);
        }

        long best = 0;
        for (int i = 0; i < n; i++) {
            int width = right[i] - left[i] - 1;   // the bars strictly between the two shorter bars
            long area = heights[i] * width;       // bar i is the shortest bar of this rectangle
            if (area > best) best = area;
        }
        System.out.println(best);
    }
}
