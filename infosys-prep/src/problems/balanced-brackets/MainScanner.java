import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = "";                                       // stays "" if the input is empty
        if (sc.hasNextLine()) s = sc.nextLine().trim();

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
