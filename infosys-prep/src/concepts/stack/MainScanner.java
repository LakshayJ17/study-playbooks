import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = "";                                   // stays "" if the input is empty
        if (sc.hasNextLine()) s = sc.nextLine().trim();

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
