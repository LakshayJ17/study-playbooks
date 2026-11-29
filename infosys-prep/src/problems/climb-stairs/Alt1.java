import java.util.*;

public class Main {
    // Another way: group the ways by k, the number of 2-steps; each group has C(n - k, k) ways.
    static final long MOD = 1000000007L;

    static long power(long x, long e) {      // x^e % MOD by repeated squaring
        long result = 1;
        x %= MOD;
        while (e > 0) {
            if ((e & 1) == 1) result = result * x % MOD;
            x = x * x % MOD;
            e >>= 1;
        }
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();

        // fact[i] = i! % MOD, for i = 0 .. n
        long[] fact = new long[n + 1];
        fact[0] = 1;
        for (int i = 1; i <= n; i++) fact[i] = fact[i - 1] * i % MOD;

        // inv[i] = the number that undoes "times i!" under % MOD
        // (Fermat's rule: x to the power MOD - 2 undoes x, because MOD is prime)
        long[] inv = new long[n + 1];
        inv[n] = power(fact[n], MOD - 2);
        for (int i = n; i > 0; i--) inv[i - 1] = inv[i] * i % MOD;

        long total = 0;
        for (int k = 0; k <= n / 2; k++) {    // k = how many 2-steps the way uses
            int moves = n - k;                // k two-steps and n - 2k one-steps
            // pick which k of the moves are the 2-steps: C(moves, k) = moves! / (k! (moves - k)!)
            long ways = fact[moves] * inv[k] % MOD * inv[moves - k] % MOD;
            total = (total + ways) % MOD;
        }

        System.out.println(total);
    }
}
