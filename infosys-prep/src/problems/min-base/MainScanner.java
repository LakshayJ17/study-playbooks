import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).

    // true if every digit of m written in this base is the same
    static boolean allSame(long m, long base) {
        long last = m % base;
        while (m > 0) {
            if (m % base != last) return false;
            m /= base;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long m = sc.nextLong();

        // tiny cases: one digit only
        if (m == 1) { System.out.println(2); return; }   // "1" in base 2
        if (m == 2) { System.out.println(3); return; }   // "2" in base 3

        // Part 1: small bases. If base*base <= m, m has 3 or more digits, so just check.
        for (long base = 2; base * base <= m; base++) {
            if (allSame(m, base)) { System.out.println(base); return; }
        }

        // Part 2: bigger bases give at most 2 digits "dd", meaning m = d*(base+1).
        long best = m - 1;                 // always works: m = "11" in base m-1
        for (long d = 1; d * d <= m; d++) {
            if (m % d == 0) {
                long b = m / d - 1;
                if (b > d) best = Math.min(best, b);   // a digit must be smaller than the base
            }
        }
        System.out.println(best);
    }
}
