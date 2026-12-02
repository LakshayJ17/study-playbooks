import java.util.*;

public class Main {
    // Another way: group the ways by 'twos', the number of 2-steps; each group has C(n - twos, twos) ways.
    static final long MOD = 1000000007L;

    static long power(long base, long exponent) {   // base^exponent % MOD by repeated squaring
        long result = 1;
        base %= MOD;
        while (exponent > 0) {
            if ((exponent & 1) == 1) result = result * base % MOD;
            base = base * base % MOD;
            exponent >>= 1;
        }
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                       // n = how many steps

        // factorial[i] = i! % MOD, for i = 0 .. n
        long[] factorial = new long[n + 1];
        factorial[0] = 1;
        for (int i = 1; i <= n; i++) factorial[i] = factorial[i - 1] * i % MOD;

        // inverse[i] = the number that undoes "times i!" under % MOD
        // (Fermat's rule: x to the power MOD - 2 undoes x, because MOD is prime)
        long[] inverse = new long[n + 1];
        inverse[n] = power(factorial[n], MOD - 2);
        for (int i = n; i > 0; i--) inverse[i - 1] = inverse[i] * i % MOD;

        long total = 0;
        for (int twos = 0; twos <= n / 2; twos++) { // twos = how many 2-steps the way uses
            int moves = n - twos;                   // twos 2-steps plus (n - 2 * twos) 1-steps
            // choose which of the moves are the 2-steps: C(moves, twos)
            long group = factorial[moves] * inverse[twos] % MOD * inverse[moves - twos] % MOD;
            total = (total + group) % MOD;
        }

        System.out.println(total);
    }
}
