// Brute force: carry one bottle at a time, from the leftmost seller to the leftmost buyer
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many houses
        int[] orders = new int[n];             // > 0: the house buys that many bottles; < 0: it sells
        for (int i = 0; i < n; i++) {
            orders[i] = sc.nextInt();
        }

        long work = 0;
        while (true) {
            int buyer = 0;
            while (buyer < n && orders[buyer] <= 0) buyer++;   // the leftmost house that still wants a bottle
            if (buyer == n) break;                             // nobody wants bottles any more
            int seller = 0;
            while (orders[seller] >= 0) seller++;              // the leftmost house that still has a bottle to sell
            orders[buyer]--;                                   // one bottle walks from the seller to the buyer
            orders[seller]++;
            work += Math.abs(buyer - seller);                  // it crosses |buyer - seller| gaps
        }

        System.out.println(work);
    }
}
