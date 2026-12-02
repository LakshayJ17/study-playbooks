// Brute force: for each value 1 to n, search the whole list of cards for it.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                     // the cards were numbered 1 to n
        int[] cards = new int[n - 1];             // the n - 1 cards that are left
        for (int i = 0; i < n - 1; i++) {
            cards[i] = sc.nextInt();
        }

        for (int value = 1; value <= n; value++) {   // try every value from 1 to n
            boolean found = false;
            for (int card : cards) {                 // search the whole list for this value
                if (card == value) { found = true; break; }
            }
            if (!found) {
                System.out.println(value);        // the first value we cannot find is the lost card
                return;
            }
        }
    }
}
