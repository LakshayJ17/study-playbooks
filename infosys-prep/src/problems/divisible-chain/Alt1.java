import java.util.*;

public class Main {
    // Another way: count the arrays that end with each value m, prime by prime, using how a prime's power can climb.
    static final int MOD = 10000;   // the modulus reported for this problem; check your statement
    static final int E = 20;        // no prime power above 2^19 fits under 10^6, so e stays below 20

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();

        // chains[e] = ways one prime's power can climb from 0 to end at exactly e,
        //             never going down, over the k places of the array
        long[] chains = new long[E + 1];
        Arrays.fill(chains, 1);                       // k = 1: the only place must hold e
        for (int step = 1; step < k; step++) {        // add one more place at the end, holding e:
            for (int e = 1; e <= E; e++) {            // the place before it may hold any power from 0 to e, so
                // new chains[e] = old chains[0] + ... + old chains[e] (chains[e - 1] is already new)
                chains[e] = (chains[e] + chains[e - 1]) % MOD;
            }
        }

        long total = 0;
        for (int m = 1; m <= n; m++) {                // m = the last element of the array
            long count = 1;                           // arrays that end with m
            int x = m;
            for (int p = 2; (long) p * p <= x; p++) { // split m into prime powers p^e
                int e = 0;
                while (x % p == 0) { x /= p; e++; }
                count = count * chains[e] % MOD;      // each prime climbs on its own, so multiply
            }
            if (x > 1) count = count * chains[1] % MOD;   // one prime is left over, with power 1
            total = (total + count) % MOD;
        }
        System.out.println(total);
    }
}
