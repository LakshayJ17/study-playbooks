/*
 * Minimum Speed to Finish in Time
 *
 * Input:
 *   line 1: n hours   (n = how many chapters,
 *                    hours = the hours she has)
 *   line 2: the pages in each of the n chapters
 * Output:
 *   the smallest speed (pages per hour)
 *   that finishes every chapter within
 *   the given hours (each hour she reads
 *   from one chapter only)
 *
 * Limits: n <= 10^5, hours <= 10^9 (and hours >= n),
 *         each chapter <= 10^9 pages
 *
 * Sample input:
 *   4 8
 *   11 6 15 4
 * Sample output:
 *   6
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // Hour totals can pass the int limit, so
    // work in long.
    static long solve(int n, long hours, long[] pages) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long hours = sc.nextLong();
        long[] pages = new long[n];
        for (int i = 0; i < n; i++) {
            pages[i] = sc.nextLong();
        }

        System.out.println(solve(n, hours, pages));
    }
}
