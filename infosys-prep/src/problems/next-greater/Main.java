import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;      // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            in.nextToken(); numbers[i] = (long) in.nval;
        }

        long[] answer = new long[n];                // answer[i] = the first bigger number to the right of position i
        Arrays.fill(answer, -1);                    // -1 until one shows up
        Deque<Integer> stack = new ArrayDeque<>();  // positions still waiting for a bigger number (the newest on top)
        for (int i = 0; i < n; i++) {
            // numbers[i] answers every smaller number waiting on top of the stack
            while (!stack.isEmpty() && numbers[stack.peek()] < numbers[i]) {
                answer[stack.pop()] = numbers[i];
            }
            stack.push(i);                          // now position i waits for its own bigger number
        }

        StringBuilder output = new StringBuilder();
        for (long value : answer) {
            if (output.length() > 0) output.append(' ');
            output.append(value);
        }
        System.out.println(output);
    }
}
