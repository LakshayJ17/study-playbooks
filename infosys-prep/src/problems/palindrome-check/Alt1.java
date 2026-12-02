import java.util.*;

public class Main {
    // Another way: build a cleaned copy (letters and digits, lower case), then compare it with its reverse.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.hasNextLine() ? sc.nextLine() : "";   // the whole line, spaces and signs included

        // keep only letters and digits, in lower case
        StringBuilder kept = new StringBuilder();
        for (char character : line.toCharArray()) {
            if (Character.isLetterOrDigit(character)) kept.append(Character.toLowerCase(character));
        }

        String forward = kept.toString();
        String backward = kept.reverse().toString();   // reverse() changes kept itself, so forward was saved first
        System.out.println(forward.equals(backward) ? "YES" : "NO");
    }
}
