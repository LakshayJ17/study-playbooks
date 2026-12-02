// Brute force: try base 2, 3, 4, ... until all digits of the number are the same.
import java.util.*;

public class Main {
    // true if every digit of number, written in this base, is the same
    static boolean allSame(long number, long base) {
        long lastDigit = number % base;      // the lowest digit
        while (number > 0) {
            if (number % base != lastDigit) return false;
            number /= base;                  // drop that digit
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long number = sc.nextLong();
        long base = 2;
        while (!allSame(number, base)) base++;   // try every base in order: the first that works is the smallest
        System.out.println(base);                // it always stops: base number - 1 writes it as "1 1"
    }
}
