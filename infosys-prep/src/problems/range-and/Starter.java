/*
 * Bitwise AND of a Range
 *
 * Input:
 *   line 1: low high   (0 <= low <= high)
 * Output:
 *   low & (low+1) & ... & high, the bitwise AND
 *   of every number from low to high
 *
 * Limits: low, high <= 2^31 - 1 (about 2 * 10^9)
 *
 * Sample input:
 *   5 7
 * Sample output:
 *   4
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // high can be 2^31 - 1, right at the int limit,
    // so low and high are long.
    static long solve(long low, long high) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long low = sc.nextLong();
        long high = sc.nextLong();

        System.out.println(solve(low, high));
    }
}
