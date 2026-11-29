import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static int nextInt() throws IOException {
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());   // move on to the next line
        return Integer.parseInt(st.nextToken());
    }

    // the largest rectangle in the histogram h: the same method as the Histogram problem
    static int largest(int[] h) {
        int n = h.length;
        int[] left = new int[n];                       // index of the nearest SHORTER bar on the left (-1 if none)
        ArrayDeque<Integer> stack = new ArrayDeque<>();   // indexes; heights grow bottom to top
        for (int i = 0; i < n; i++) {
            while (!stack.isEmpty() && h[stack.peek()] >= h[i]) stack.pop();
            left[i] = stack.isEmpty() ? -1 : stack.peek();
            stack.push(i);
        }
        int[] right = new int[n];                      // index of the nearest SHORTER bar on the right (n if none)
        stack.clear();
        for (int i = n - 1; i >= 0; i--) {
            while (!stack.isEmpty() && h[stack.peek()] >= h[i]) stack.pop();
            right[i] = stack.isEmpty() ? n : stack.peek();
            stack.push(i);
        }
        int best = 0;
        for (int i = 0; i < n; i++) {
            int width = right[i] - left[i] - 1;        // the bars strictly between the two shorter bars
            best = Math.max(best, h[i] * width);       // bar i is the shortest bar of this rectangle
        }
        return best;
    }

    public static void main(String[] args) throws IOException {
        int R = nextInt(), C = nextInt();
        int[] h = new int[C];                          // h[c] = unbroken 1s in column c, counting up from the current row
        int best = 0;
        for (int r = 0; r < R; r++) {
            for (int c = 0; c < C; c++) {
                int cell = nextInt();
                h[c] = cell == 1 ? h[c] + 1 : 0;       // a 0 breaks the column, so its bar drops to 0
            }
            best = Math.max(best, largest(h));         // the best rectangle whose bottom edge is this row
        }
        System.out.println(best);
    }
}
