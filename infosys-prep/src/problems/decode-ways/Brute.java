// Brute force: recursion that tries a 1-digit and a 2-digit letter at every place, with no table.
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;

    // the number of ways to read s from place i to the end, found by trying both cuts every time
    static long count(String s, int i) {
        if (i == s.length()) return 1;                    // everything is read: one finished message
        long ways = 0;
        if (s.charAt(i) != '0') {
            ways += count(s, i + 1);                      // the next letter uses one digit, 1..9
        }
        if (i + 1 < s.length()) {
            int two = Integer.parseInt(s.substring(i, i + 2));
            if (two >= 10 && two <= 26) {
                ways += count(s, i + 2);                  // the next letter uses two digits, 10..26
            }
        }
        return ways;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        System.out.println(count(s, 0) % MOD);
    }
}
