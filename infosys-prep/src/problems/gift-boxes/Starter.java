/*
 * Pack Gifts into K Boxes
 *
 * Input:
 *   line 1: n k   (n = how many gifts,
 *           k = how many boxes)
 *   line 2: the type of each gift
 * Output:
 *   cut the row into exactly k boxes of
 *   neighbouring gifts (none empty); a
 *   box is worth its number of different
 *   types; print the largest total worth,
 *   or -1 if k > n
 *
 * Limits: no fixed limits; plan for n up
 *         to about 2000; a type can be a
 *         big number (up to 10^9)
 *
 * Sample input:
 *   6 3
 *   1 1 2 2 3 3
 * Sample output:
 *   5
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, int k, long[] gifts) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();
        long[] gifts = new long[n];
        for (int i = 0; i < n; i++) {
            gifts[i] = sc.nextLong();
        }

        System.out.println(solve(n, k, gifts));
    }
}
