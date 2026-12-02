// Brute force: delete each copy of d in turn and keep the biggest result
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String num = sc.next();                // the number, read as a word (it can be 100 digits long)
        char d = sc.next().charAt(0);          // the digit to remove

        String best = "";
        for (int i = 0; i < num.length(); i++) {
            if (num.charAt(i) == d) {
                String candidate = num.substring(0, i) + num.substring(i + 1);   // num without position i
                // all candidates have the same length, so comparing them as strings is fair
                if (candidate.compareTo(best) > 0) best = candidate;
            }
        }
        System.out.println(best);
    }
}
