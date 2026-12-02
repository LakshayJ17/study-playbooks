/*
 * Monster Quest
 *
 * Input:
 *   line 1: n     (how many monsters)
 *   line 2: exp   (your starting experience)
 *   line 3: power[0] .. power[n-1]
 *   line 4: bonus[0] .. bonus[n-1]
 * Output:
 *   the most monsters you can beat. You can
 *   fight one only if exp >= its power; a
 *   win adds its bonus to exp. Any order,
 *   each monster at most once.
 *
 * Limits: n <= 10^5; exp, each power and bonus
 *         up to 10^9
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
    // exp can grow past the int limit, so it is
    // a long.
    static int solve(int n, long exp, long[] power, long[] bonus) {
        // your code here

        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long exp = sc.nextLong();
        long[] power = new long[n];
        long[] bonus = new long[n];
        for (int i = 0; i < n; i++) {
            power[i] = sc.nextLong();
        }
        for (int i = 0; i < n; i++) {
            bonus[i] = sc.nextLong();
        }

        System.out.println(solve(n, exp, power, bonus));
    }
}
