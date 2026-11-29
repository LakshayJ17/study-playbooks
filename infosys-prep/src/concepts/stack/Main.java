import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        String s = (line == null) ? "" : line.trim();

        ArrayDeque<Character> stack = new ArrayDeque<>();

        for (char ch : s.toCharArray()) {
            if (ch == '(' || ch == '[' || ch == '{') {
                stack.push(ch);                      // opener: wait on the stack for its partner
            } else {
                // closer: the most recent unclosed opener must be its partner
                char need = (ch == ')') ? '(' : (ch == ']') ? '[' : '{';   // the opener this closer needs
                if (stack.isEmpty() || stack.peek() != need) {
                    System.out.println("NO");
                    return;
                }
                stack.pop();                         // matched pair, remove the opener
            }
        }
        // leftover openers were never closed
        System.out.println(stack.isEmpty() ? "YES" : "NO");
    }
}
