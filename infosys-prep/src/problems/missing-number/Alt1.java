import java.util.*;

public class Main {
    // Another way: XOR all of 1..n and all the cards; every pair cancels and only the lost card is left.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                     // the cards were numbered 1 to n
        int[] cards = new int[n - 1];             // the n - 1 cards that are left
        for (int i = 0; i < n - 1; i++) {
            cards[i] = sc.nextInt();
        }

        int xor = 0;
        for (int value = 1; value <= n; value++) {   // mix in every number from 1 to n
            xor ^= value;
        }
        for (int card : cards) {                  // mix in every card we have: each one cancels its twin from 1..n
            xor ^= card;
        }

        System.out.println(xor);                  // only the lost card has no twin, so it is what is left
    }
}
