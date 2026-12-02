import java.util.*;

public class Main {
    // Another way: sort the cards, then for each card count the copies of its partner to its right with binary search.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] cards = new long[n];
        for (int i = 0; i < n; i++) {
            cards[i] = sc.nextLong();
        }
        Arrays.sort(cards);                    // after sorting, equal values sit side by side

        long pairs = 0;                        // long, because the count can reach about 5 * 10^9
        for (int i = 0; i < n; i++) {
            long partner = target - cards[i];
            // copies of partner to the right of i = (first position after the last copy) - (first copy)
            int first = firstAtLeast(cards, i + 1, partner);
            int afterLast = firstGreater(cards, i + 1, partner);
            pairs += afterLast - first;
        }
        System.out.println(pairs);
    }

    // the first position (from 'low' onwards) whose value is >= value
    static int firstAtLeast(long[] cards, int low, long value) {
        int high = cards.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (cards[mid] < value) low = mid + 1; else high = mid;
        }
        return low;
    }

    // the first position (from 'low' onwards) whose value is > value
    static int firstGreater(long[] cards, int low, long value) {
        int high = cards.length;
        while (low < high) {
            int mid = (low + high) / 2;
            if (cards[mid] <= value) low = mid + 1; else high = mid;
        }
        return low;
    }
}
