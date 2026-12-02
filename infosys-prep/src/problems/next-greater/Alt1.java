// Another way: walk from the right end, keeping a stack of values that could still be an answer.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                       // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        long[] answer = new long[n];
        Arrays.fill(answer, -1);
        Deque<Long> stack = new ArrayDeque<>();     // values to the right of position i that may still be an answer; nearest on top
        for (int i = n - 1; i >= 0; i--) {          // walk from the right end to the left
            // a value <= numbers[i] can never be the answer for numbers[i], or for anyone to its left:
            // numbers[i] is nearer to them and at least as big
            while (!stack.isEmpty() && stack.peek() <= numbers[i]) {
                stack.pop();
            }
            if (!stack.isEmpty()) answer[i] = stack.peek();   // the nearest bigger value on the right
            stack.push(numbers[i]);                           // numbers[i] may be the answer for numbers to its left
        }

        StringBuilder output = new StringBuilder();
        for (long value : answer) {
            if (output.length() > 0) output.append(' ');
            output.append(value);
        }
        System.out.println(output);
    }
}
