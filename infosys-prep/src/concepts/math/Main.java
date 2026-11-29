import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1_000_000_007L;

    // Euclid: gcd(a, b) = gcd(b, a % b); stop when b becomes 0
    static long gcd(long a, long b) {
        while (b != 0) { long t = a % b; a = b; b = t; }
        return a;
    }

    // sieve of Eratosthenes: cross out multiples of each prime
    static int countPrimes(int n) {
        if (n < 2) return 0;
        boolean[] isPrime = new boolean[n + 1];
        Arrays.fill(isPrime, true);
        isPrime[0] = isPrime[1] = false;
        for (int i = 2; i * i <= n; i++) {
            if (isPrime[i]) {
                for (int j = i * i; j <= n; j += i) isPrime[j] = false;   // smaller multiples were already crossed out
            }
        }
        int count = 0;
        for (int i = 2; i <= n; i++) if (isPrime[i]) count++;    // what is left uncrossed is prime
        return count;
    }

    // fast power: square the base, multiply it in when the current bit of exp is 1
    static long power(long base, long exp, long mod) {
        long result = 1;
        base %= mod;
        while (exp > 0) {
            if ((exp & 1) == 1) result = result * base % mod;
            base = base * base % mod;
            exp >>= 1;
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        long a = Long.parseLong(st.nextToken());
        long b = Long.parseLong(st.nextToken());
        int n = Integer.parseInt(st.nextToken());
        long g = gcd(a, b);
        System.out.println(g);
        System.out.println(a / g * b);        // lcm: divide first so it does not overflow
        System.out.println(countPrimes(n));
        System.out.println(power(a, b, MOD));
    }
}
