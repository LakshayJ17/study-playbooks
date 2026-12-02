import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                     // the cards were numbered 1 to n
        int[] cards = new int[n - 1];             // the n - 1 cards that are left
        for (int i = 0; i < n - 1; i++) {
            cards[i] = sc.nextInt();
        }

        long full = (long) n * (n + 1) / 2;       // 1 + 2 + ... + n: the total if no card were lost; long, it can pass 2 * 10^9
        long total = 0;                           // the total of the cards we have
        for (int card : cards) {
            total += card;
        }

        System.out.println(full - total);         // the gap between the two totals is the lost card
    }
}
