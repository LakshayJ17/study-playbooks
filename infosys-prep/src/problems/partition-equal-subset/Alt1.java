import java.math.BigInteger;
import java.util.*;

public class Main {
    // Another way: keep every sum we can make as one bit of a big number; shifting by 'number' adds it to all sums at once.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                 // n = how many numbers
        int[] numbers = new int[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextInt();
        }

        int total = 0;
        for (int number : numbers) total += number;
        if (total % 2 == 1) {
            System.out.println("No");         // an odd total cannot be cut into two equal whole halves
            return;
        }
        int half = total / 2;

        // bit number 'amount' of bits is 1 when some of the numbers seen so far add up to exactly amount
        BigInteger bits = BigInteger.ONE;     // only bit 0 is 1: pick no numbers, sum 0
        for (int number : numbers) {
            // shifting left by 'number' adds number to every sum we can already make; OR keeps the old sums too
            bits = bits.or(bits.shiftLeft(number));
        }
        System.out.println(bits.testBit(half) ? "Yes" : "No");
    }
}
