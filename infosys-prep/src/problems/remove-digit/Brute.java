// Brute force: delete each copy of digit in turn and keep the biggest result
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String number = sc.next();             // the number, read as a word (it can be 100 digits long)
        char digit = sc.next().charAt(0);      // the digit to remove

        String best = "";
        for (int i = 0; i < number.length(); i++) {
            if (number.charAt(i) == digit) {
                String candidate = number.substring(0, i) + number.substring(i + 1);   // number without position i
                // all candidates have the same length, so comparing them as strings is fair
                if (candidate.compareTo(best) > 0) best = candidate;
            }
        }
        System.out.println(best);
    }
}
