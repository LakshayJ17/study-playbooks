import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        String brackets = (line == null) ? "" : line.trim();   // one line of brackets, like {[()]}

        ArrayDeque<Character> stack = new ArrayDeque<>();   // openers still waiting for their partner
        boolean balanced = true;

        for (char bracket : brackets.toCharArray()) {
            if (bracket == '(' || bracket == '[' || bracket == '{') {
                stack.push(bracket);                     // opener: wait on the stack for its partner
            } else {
                // closer: the most recent opener still waiting must be its partner
                char opener = (bracket == ')') ? '(' : (bracket == ']') ? '[' : '{';   // the opener this closer must meet
                if (stack.isEmpty() || stack.peek() != opener) {
                    balanced = false;                    // nothing to close, or the brackets cross
                    break;
                }
                stack.pop();                             // a matched pair: remove the opener
            }
        }
        if (!stack.isEmpty()) balanced = false;          // leftover openers were never closed
        System.out.println(balanced ? "YES" : "NO");
    }
}
