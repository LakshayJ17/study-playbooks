import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                       // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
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
