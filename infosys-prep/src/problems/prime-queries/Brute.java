// Brute force: for each query, test every number from l to r by trying its divisors
import java.util.*;

public class Main {
    static boolean isPrime(int x) {
        if (x < 2) return false;                  // 0 and 1 are not prime
        for (long d = 2; d * d <= x; d++) {       // a divisor bigger than sqrt(x) pairs with one smaller than it
            if (x % d == 0) return false;         // d divides x, so x is not prime
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int l = sc.nextInt(), r = sc.nextInt();
            int count = 0;
            for (int x = l; x <= r; x++) {        // walk every number in the range
                if (isPrime(x)) count++;
            }
            out.append(count).append('\n');
        }
        System.out.print(out);
    }
}
