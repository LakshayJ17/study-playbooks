import java.util.*;

public class Main {
    // Another way: build a cleaned copy (letters and digits, lower case), then compare it with its reverse.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";

        // keep only letters and digits, in lower case
        StringBuilder clean = new StringBuilder();
        for (char ch : s.toCharArray()) {
            if (Character.isLetterOrDigit(ch)) clean.append(Character.toLowerCase(ch));
        }

        String forward = clean.toString();
        String backward = clean.reverse().toString();   // reverse() changes clean itself, so forward was saved first
        System.out.println(forward.equals(backward) ? "YES" : "NO");
    }
}
