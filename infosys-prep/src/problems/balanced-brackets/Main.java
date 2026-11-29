import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        String s = (line == null) ? "" : line.trim();

        ArrayDeque<Character> stack = new ArrayDeque<>();   // openers still waiting
        boolean ok = true;

        for (char ch : s.toCharArray()) {
            if (ch == '(' || ch == '[' || ch == '{') {
                stack.push(ch);                              // opener: wait on the stack
            } else {
                // the opener this closer needs
                char partner = (ch == ')') ? '(' : (ch == ']') ? '[' : '{';
                // it must match the most recent opener that is still waiting
                if (stack.isEmpty() || stack.peek() != partner) {
                    ok = false;                              // nobody waiting, or the wrong one on top
                    break;
                }
                stack.pop();                                 // a matched pair: this opener is done
            }
        }
        // an opener still on the stack was never closed
        if (!stack.isEmpty()) ok = false;
        System.out.println(ok ? "YES" : "NO");
    }
}
