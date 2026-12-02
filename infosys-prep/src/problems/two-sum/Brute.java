// Brute force: check every pair of cards
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] cards = new long[n];
        for (int i = 0; i < n; i++) {
            cards[i] = sc.nextLong();
        }

        long pairs = 0;
        for (int i = 0; i < n; i++) {               // i = position of the left card
            for (int j = i + 1; j < n; j++) {       // j = position of a card to its right
                if (cards[i] + cards[j] == target) {
                    pairs++;
                }
            }
        }
        System.out.println(pairs);
    }
}
