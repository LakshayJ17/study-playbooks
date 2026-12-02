// Brute force: recursion that tries a 1-digit and a 2-digit letter at every position, with no table.
import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static String digits;

    // how many ways to read the digits from position i to the end, found by trying both cuts every time
    static long count(int i) {
        if (i == digits.length()) return 1;               // everything is read: one finished message
        long total = 0;
        if (digits.charAt(i) != '0') {
            total += count(i + 1);                        // the next letter uses one digit, 1..9
        }
        if (i + 1 < digits.length()) {
            int pair = Integer.parseInt(digits.substring(i, i + 2));
            if (pair >= 10 && pair <= 26) {
                total += count(i + 2);                    // the next letter uses two digits, 10..26
            }
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        digits = sc.next();
        System.out.println(count(0) % MOD);
    }
}
