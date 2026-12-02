import java.util.*;

public class Main {
    // Another way: sort the cards, then move two pointers inward from both ends.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] cards = new long[n];
        for (int i = 0; i < n; i++) {
            cards[i] = sc.nextLong();
        }
        Arrays.sort(cards);                    // small values on the left, big values on the right

        long pairs = 0;                        // long, because the count can reach about 5 * 10^9
        int left = 0, right = n - 1;           // one pointer at each end
        while (left < right) {
            long total = cards[left] + cards[right];
            if (total < target) {
                left++;                        // too small: we need a bigger left card
            } else if (total > target) {
                right--;                       // too big: we need a smaller right card
            } else if (cards[left] == cards[right]) {
                // every card from left to right shows the same value (half of the target)
                long same = right - left + 1;
                pairs += same * (same - 1) / 2;   // any 2 of these cards make a pair
                break;
            } else {
                // count the copies of the left value and of the right value
                int leftCopies = 1;
                while (cards[left + leftCopies] == cards[left]) leftCopies++;
                int rightCopies = 1;
                while (cards[right - rightCopies] == cards[right]) rightCopies++;
                pairs += (long) leftCopies * rightCopies;   // each left copy pairs with each right copy
                left += leftCopies;
                right -= rightCopies;
            }
        }
        System.out.println(pairs);
    }
}
