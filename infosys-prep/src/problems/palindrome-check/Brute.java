// Brute force: clean the line, then keep cutting off the first and last characters while they match.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.hasNextLine() ? sc.nextLine() : "";   // the whole line, spaces and signs included

        // keep only letters and digits, in lower case
        StringBuilder kept = new StringBuilder();
        for (char character : line.toCharArray()) {
            if (Character.isLetterOrDigit(character)) kept.append(Character.toLowerCase(character));
        }
        String cleaned = kept.toString();

        // peel the ends: the first and last characters must match, then check what is left inside
        String answer = "YES";                                 // 0 or 1 characters left at the end: nothing can break the mirror
        while (cleaned.length() >= 2) {
            if (cleaned.charAt(0) != cleaned.charAt(cleaned.length() - 1)) {
                answer = "NO";
                break;
            }
            cleaned = cleaned.substring(1, cleaned.length() - 1);   // a new, shorter copy without the two ends
        }
        System.out.println(answer);
    }
}
