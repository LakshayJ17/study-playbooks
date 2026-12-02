// Brute force: clean the line, then keep cutting off the first and last characters while they match.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.hasNextLine() ? sc.nextLine() : "";   // the whole line, spaces and signs included

        // keep only letters and digits, in lower case
        StringBuilder sb = new StringBuilder();
        for (char ch : s.toCharArray()) {
            if (Character.isLetterOrDigit(ch)) sb.append(Character.toLowerCase(ch));
        }
        String text = sb.toString();

        // peel the ends: the first and last characters must match, then check what is left inside
        while (text.length() >= 2) {
            if (text.charAt(0) != text.charAt(text.length() - 1)) {
                System.out.println("NO");
                return;
            }
            text = text.substring(1, text.length() - 1);   // a new, shorter copy without the two ends
        }
        System.out.println("YES");                         // 0 or 1 characters left: nothing can break the mirror
    }
}
