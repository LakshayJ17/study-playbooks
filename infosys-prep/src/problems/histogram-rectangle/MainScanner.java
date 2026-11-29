import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];                  // long, so h[i] * width cannot overflow
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();

        // left[i] = index of the nearest SHORTER bar on the left of bar i (-1 if none)
        int[] left = new int[n];
        ArrayDeque<Integer> stack = new ArrayDeque<>();   // indexes; heights grow bottom to top
        for (int i = 0; i < n; i++) {
            // a bar that is not shorter than h[i] can never stop bar i, or any bar after it
            while (!stack.isEmpty() && h[stack.peek()] >= h[i]) stack.pop();
            left[i] = stack.isEmpty() ? -1 : stack.peek();    // the top is the nearest shorter bar
            stack.push(i);
        }

        // right[i] = index of the nearest SHORTER bar on the right of bar i (n if none)
        int[] right = new int[n];
        stack.clear();
        for (int i = n - 1; i >= 0; i--) {                   // the same walk, from the right end
            while (!stack.isEmpty() && h[stack.peek()] >= h[i]) stack.pop();
            right[i] = stack.isEmpty() ? n : stack.peek();
            stack.push(i);
        }

        long best = 0;
        for (int i = 0; i < n; i++) {
            int width = right[i] - left[i] - 1;   // the bars strictly between the two shorter bars
            long area = h[i] * width;             // bar i is the shortest bar of this rectangle
            if (area > best) best = area;
        }
        System.out.println(best);
    }
}
