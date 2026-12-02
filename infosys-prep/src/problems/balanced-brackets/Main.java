import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String brackets = br.readLine().trim();             // the string of brackets, for example {()[()]}

        ArrayDeque<Character> stack = new ArrayDeque<>();   // openers still waiting (top = stack.peek())
        boolean balanced = true;

        for (char bracket : brackets.toCharArray()) {
            if (bracket == '(' || bracket == '[' || bracket == '{') {
                stack.push(bracket);                         // opener: wait on the stack
            } else {
                // partner = the opener this closer needs
                char partner = (bracket == ')') ? '(' : (bracket == ']') ? '[' : '{';
                if (stack.isEmpty() || stack.peek() != partner) {
                    balanced = false;                        // nobody waiting, or the wrong opener on top
                    break;
                }
                stack.pop();                                 // a matched pair: this opener is done
            }
        }
        if (!stack.isEmpty()) balanced = false;              // an opener still on the stack was never closed
        System.out.println(balanced ? "YES" : "NO");
    }
}
