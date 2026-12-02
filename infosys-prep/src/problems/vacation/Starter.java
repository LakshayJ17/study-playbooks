/*
 * Longest Vacation
 *
 * Input:
 *   line 1: n m cancels
 *     n = days (numbered 1 to n)
 *     m = how many busy days
 *     cancels = busy days you may cancel (at most)
 *   line 2: the m busy days
 *           (any order, may repeat)
 * Output:
 *   the longest run of free days in a row
 *
 * Limits: n <= 10^6
 *
 * Sample input:
 *   10 5 2
 *   6 9 3 2 7
 * Sample output:
 *   5
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    static int solve(int n, int m, int cancels, int[] days) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int m = sc.nextInt();
        int cancels = sc.nextInt();
        int[] days = new int[m];
        for (int i = 0; i < m; i++) {
            days[i] = sc.nextInt();
        }

        System.out.println(solve(n, m, cancels, days));
    }
}
