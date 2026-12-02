/*
 * Monster Quest
 *
 * Input:
 *   line 1: n            (how many monsters)
 *   line 2: experience   (your starting experience)
 *   line 3: the n powers
 *   line 4: the n bonuses
 * Output:
 *   the most monsters you can beat. You can
 *   fight one only if experience >= its power;
 *   a win adds its bonus to experience. Any
 *   order, each monster at most once.
 *
 * Limits: n <= 10^5; experience, each power
 *         and each bonus up to 10^9
 *
 * Sample input:
 *   2
 *   123
 *   78 130
 *   10 0
 * Sample output:
 *   2
 */
import java.util.*;

public class Main {

    // Write your logic here and return the answer.
    // experience can grow past the int limit,
    // so it is a long.
    static int solve(int n, long experience, long[] powers, long[] bonuses) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long experience = sc.nextLong();
        long[] powers = new long[n];
        long[] bonuses = new long[n];
        for (int i = 0; i < n; i++) {
            powers[i] = sc.nextLong();
        }
        for (int i = 0; i < n; i++) {
            bonuses[i] = sc.nextLong();
        }

        System.out.println(solve(n, experience, powers, bonuses));
    }
}
