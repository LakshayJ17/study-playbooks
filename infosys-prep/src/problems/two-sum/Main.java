import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int n = (int) in.nval;            // how many cards
        in.nextToken(); long target = (long) in.nval;
        long[] cards = new long[n];                        // the number on each card
        for (int i = 0; i < n; i++) {
            in.nextToken();
            cards[i] = (long) in.nval;
        }

        // seen: value -> how many cards showing this value we have already walked past
        HashMap<Long, Integer> seen = new HashMap<>();
        long pairs = 0;                        // long, because the count can reach about 5 * 10^9

        for (long card : cards) {
            long partner = target - card;                     // the value that would complete this card to the target
            pairs += seen.getOrDefault(partner, 0);           // every earlier card showing 'partner' makes one pair
            seen.put(card, seen.getOrDefault(card, 0) + 1);   // only now add this card, so it never pairs with itself
        }
        System.out.println(pairs);
    }
}
