/*
 * Bitwise AND of a Range
 *
 * Input:
 *   line 1: L R   (0 <= L <= R)
 * Output:
 *   L & (L+1) & ... & R, the bitwise AND
 *   of every number from L to R
 *
 * Limits: L, R <= 2^31 - 1 (about 2 * 10^9)
 *
 * Sample input:
 *   5 7
 * Sample output:
 *   4
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // R can be 2^31 - 1, right at the int limit,
    // so L and R are long.
    static long solve(long L, long R) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long L = sc.nextLong();
        long R = sc.nextLong();

        System.out.println(solve(L, R));
    }
}
