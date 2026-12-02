// Brute force: try base 2, 3, 4, ... until all digits of m are the same.
import java.util.*;

public class Main {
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
        long base = 2;
        while (!allSame(m, base)) base++;   // try every base in order: the first that works is the smallest
        System.out.println(base);           // it always stops: base m - 1 writes m as "11"
    }
}
