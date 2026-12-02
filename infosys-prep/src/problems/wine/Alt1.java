import java.util.*;

public class Main {
    // Another way: match the leftmost buyer with the leftmost seller, again and again, and add bottles x distance.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many houses
        long[] orders = new long[n];           // > 0: the house buys that many bottles; < 0: it sells
        for (int i = 0; i < n; i++) {
            orders[i] = sc.nextLong();
        }

        int buyer = 0;       // the leftmost house that still wants to buy
        int seller = 0;      // the leftmost house that still has bottles to sell
        long work = 0;       // can reach about 2.5 * 10^12, too big for int
        while (true) {
            while (buyer < n && orders[buyer] <= 0) buyer++;
            while (seller < n && orders[seller] >= 0) seller++;
            if (buyer == n || seller == n) break;                  // everyone is served (buying and selling balance)
            long moved = Math.min(orders[buyer], -orders[seller]); // bottles carried from the seller to the buyer
            work += moved * Math.abs(buyer - seller);              // each bottle walks |buyer - seller| gaps
            orders[buyer] -= moved;                                // the buyer needs fewer now
            orders[seller] += moved;                               // the seller has fewer left to sell
        }
        System.out.println(work);
    }
}
