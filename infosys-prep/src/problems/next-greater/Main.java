import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;
        long[] a = new long[n];
        for (int i = 0; i < n; i++) { in.nextToken(); a[i] = (long) in.nval; }

        long[] ans = new long[n];
        Arrays.fill(ans, -1);                    // -1 until someone bigger shows up
        Deque<Integer> stack = new ArrayDeque<>(); // indexes still waiting
        for (int i = 0; i < n; i++) {
            // a[i] answers every smaller number waiting on top of the stack
            while (!stack.isEmpty() && a[stack.peek()] < a[i]) {
                ans[stack.pop()] = a[i];
            }
            stack.push(i);                        // now a[i] waits for its own answer
        }

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb);
    }
}
