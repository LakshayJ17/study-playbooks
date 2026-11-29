// Another way: walk from the right end, keeping a stack of values that could still be an answer.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) { a[i] = sc.nextLong(); }

        long[] ans = new long[n];
        Arrays.fill(ans, -1);
        Deque<Long> stack = new ArrayDeque<>();   // values to the right of i that may still be an answer; nearest on top
        for (int i = n - 1; i >= 0; i--) {        // walk from the right end to the left
            // a value <= a[i] can never be the answer for a[i], or for anyone to its left:
            // a[i] is nearer to them and at least as big
            while (!stack.isEmpty() && stack.peek() <= a[i]) {
                stack.pop();
            }
            if (!stack.isEmpty()) ans[i] = stack.peek();   // the nearest bigger value on the right
            stack.push(a[i]);                             // a[i] may be the answer for numbers to its left
        }

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) sb.append(' ');
            sb.append(ans[i]);
        }
        System.out.println(sb);
    }
}
