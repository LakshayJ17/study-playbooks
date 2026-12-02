import java.io.*;
import java.util.*;

public class Main {

    // The biggest rectangle under a bar chart (the same method as the Histogram problem).
    static int largest(int[] heights) {
        int n = heights.length;                        // n = how many bars
        int[] left = new int[n];                       // left[i] = position of the nearest SHORTER bar to the left (-1 if none)
        ArrayDeque<Integer> stack = new ArrayDeque<>();   // positions of bars; their heights grow from bottom to top
        for (int i = 0; i < n; i++) {
            // as tall as bar i or taller: it can never block bar i or any later bar
            while (!stack.isEmpty() && heights[stack.peek()] >= heights[i]) stack.pop();
            left[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(i);
        }
        int[] right = new int[n];                      // right[i] = position of the nearest SHORTER bar to the right (n if none)
        stack.clear();
        for (int i = n - 1; i >= 0; i--) {             // the same walk, from the right end
            while (!stack.isEmpty() && heights[stack.peek()] >= heights[i]) stack.pop();
            right[i] = stack.isEmpty() ? n : stack.peek();
            stack.push(i);
        }
        int best = 0;
        for (int i = 0; i < n; i++) {
            int width = right[i] - left[i] - 1;        // the bars strictly between the two shorter bars
            best = Math.max(best, heights[i] * width); // a rectangle as tall as bar i, as wide as it can stretch
        }
        return best;
    }

    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static int nextInt() throws IOException {
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // move on to the next line
        return Integer.parseInt(st.nextToken());
    }

    public static void main(String[] args) throws IOException {
        int rows = nextInt(), cols = nextInt();
        int[][] grid = new int[rows][cols];            // the 0s and 1s
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                grid[row][col] = nextInt();
            }
        }

        int[] heights = new int[cols];                 // heights[col] = 1s standing one above another in this column, ending at the current row
        int best = 0;
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (grid[row][col] == 1) heights[col]++;   // the column of 1s grows by one
                else heights[col] = 0;                     // a 0 breaks the column, so its bar drops to 0
            }
            best = Math.max(best, largest(heights));   // the best rectangle whose bottom edge is this row
        }
        System.out.println(best);
    }
}
