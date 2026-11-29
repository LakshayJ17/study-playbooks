import java.util.*;

public class Main {
    // Another way: one walk with one stack; each bar's area is worked out at the moment it is popped.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] h = new long[n];                  // long, so h[top] * width cannot overflow
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();

        long best = 0;
        ArrayDeque<Integer> stack = new ArrayDeque<>();   // indexes; heights grow bottom to top
        for (int i = 0; i <= n; i++) {
            long cur = i < n ? h[i] : 0;         // a pretend bar of height 0 after the end pops every bar left
            while (!stack.isEmpty() && h[stack.peek()] >= cur) {
                int top = stack.pop();           // bar top is the shortest bar of the rectangle we measure now
                // bar i stops it on the right; the new top of the stack stops it on the left (-1 if none)
                int left = stack.isEmpty() ? -1 : stack.peek();
                int width = i - left - 1;        // the bars strictly between the two
                long area = h[top] * width;
                if (area > best) best = area;
            }
            stack.push(i);
        }
        System.out.println(best);
    }
}
