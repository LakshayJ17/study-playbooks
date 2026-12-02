import java.io.*;
import java.util.*;

public class Main {
    static final long MOD = 1_000_000_007L;

    // Euclid: gcd(first, second) = gcd(second, first % second); stop when second becomes 0
    static long gcd(long first, long second) {
        while (second != 0) {
            long remainder = first % second;
            first = second;
            second = remainder;
        }
        return first;
    }

    // sieve of Eratosthenes: cross out the multiples of each prime
    static int countPrimes(int limit) {
        if (limit < 2) return 0;
        boolean[] isPrime = new boolean[limit + 1];   // isPrime[i] = true while number i is not crossed out
        Arrays.fill(isPrime, true);
        isPrime[0] = isPrime[1] = false;
        for (int i = 2; i * i <= limit; i++) {
            if (isPrime[i]) {
                for (int multiple = i * i; multiple <= limit; multiple += i) {   // smaller multiples were already crossed out
                    isPrime[multiple] = false;
                }
            }
        }
        int count = 0;
        for (boolean prime : isPrime) {
            if (prime) count++;                         // what is left uncrossed is prime
        }
        return count;
    }

    // fast power: square the base, and multiply it in when the current bit of exponent is 1
    static long power(long base, long exponent, long mod) {
        long result = 1;
        base %= mod;
        while (exponent > 0) {
            if ((exponent & 1) == 1) result = result * base % mod;
            base = base * base % mod;
            exponent >>= 1;            // drop the bit we just used
        }
        return result;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        long first = Long.parseLong(st.nextToken());
        long second = Long.parseLong(st.nextToken());
        int limit = Integer.parseInt(st.nextToken());
        long gcdValue = gcd(first, second);
        System.out.println(gcdValue);
        System.out.println(first / gcdValue * second);   // lcm: divide first so it does not overflow
        System.out.println(countPrimes(limit));
        System.out.println(power(first, second, MOD));
    }
}
