/*
 * Pairs with a Target Sum
 *
 * Input:
 *   line 1: n target   (n = how many cards)
 *   line 2: the n card values
 * Output:
 *   how many pairs of cards add up
 *   to exactly target
 *
 * Limits: n <= 10^5, card <= 10^9,
 *         target <= 2 * 10^9
 *
 * Sample input:
 *   6 10
 *   4 6 5 5 6 3
 * Sample output:
 *   3
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // The count can pass the int limit, so it is a long.
    static long solve(int n, long target, long[] cards) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long target = sc.nextLong();
        long[] cards = new long[n];
        for (int i = 0; i < n; i++) {
            cards[i] = sc.nextLong();
        }

        System.out.println(solve(n, target, cards));
    }
}
