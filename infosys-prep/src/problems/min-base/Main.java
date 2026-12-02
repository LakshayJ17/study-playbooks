import java.io.*;

public class Main {

    // true if every digit of number, written in this base, is the same
    static boolean allSame(long number, long base) {
        long lastDigit = number % base;                 // the lowest digit
        while (number > 0) {
            if (number % base != lastDigit) return false;   // number % base is the current lowest digit
            number /= base;                             // drop that digit and move to the next one
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        long number = Long.parseLong(br.readLine().trim());                    // the number (M in the statement); up to 10^12, so long

        // tiny cases: the number is a single digit
        if (number == 1) { System.out.println(2); return; }   // "1" in base 2
        if (number == 2) { System.out.println(3); return; }   // "2" in base 3

        // Part 1: small bases. If base * base <= number, the number has 3 or more digits, so just check.
        for (long base = 2; base * base <= number; base++) {
            if (allSame(number, base)) { System.out.println(base); return; }
        }

        // Part 2: bigger bases give 2 digits. Two equal digits mean number = digit * (base + 1).
        long best = number - 1;                         // always works: number is "1 1" in base number - 1
        for (long digit = 1; digit * digit <= number; digit++) {   // digit < base, so digit * digit < number
            if (number % digit == 0) {
                long base = number / digit - 1;
                if (base > digit) best = Math.min(best, base);   // a digit must be smaller than its base
            }
        }
        System.out.println(best);
    }
}
