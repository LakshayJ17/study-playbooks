// Brute force: try every number of pieces from the length down to 1; it works when it divides every letter count.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String text = sc.next();

        // count[letter] = how many times this letter appears
        int[] count = new int[256];
        for (char letter : text.toCharArray()) count[letter]++;

        for (int pieces = text.length(); pieces >= 1; pieces--) {   // from the most possible down to 1
            boolean works = true;
            for (int times : count) {
                if (times > 0 && times % pieces != 0) {
                    works = false;          // this letter cannot be shared equally among the pieces
                    break;
                }
            }
            if (works) {
                System.out.println(pieces); // the first number that works is the largest
                return;
            }
        }
    }
}
