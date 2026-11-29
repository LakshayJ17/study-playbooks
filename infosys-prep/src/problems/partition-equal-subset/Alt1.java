import java.math.BigInteger;
import java.util.*;

public class Main {
    // Another way: keep every reachable sum as one bit of a big number; shifting by x adds x to all sums at once.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int total = 0;
        for (int x : a) total += x;
        if (total % 2 == 1) {
            System.out.println("No");         // an odd total cannot be cut into two equal whole halves
            return;
        }
        int target = total / 2;

        // bit s of bits is 1 when some of the numbers seen so far add up to exactly s
        BigInteger bits = BigInteger.ONE;     // only bit 0 is set: pick nothing, sum 0
        for (int x : a) {
            // shifting left by x adds x to every sum we can already make; OR keeps the old sums too
            bits = bits.or(bits.shiftLeft(x));
        }
        System.out.println(bits.testBit(target) ? "Yes" : "No");
    }
}
