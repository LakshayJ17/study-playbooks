import java.util.*;

public class Main {
    // Another way: count the arrays that end with each value, prime by prime, using how a prime's power can climb.
    static final int MOD = 10000;     // the modulus reported for this problem; check your statement
    static final int MAX_POWER = 20;  // no prime power above 2^19 fits under 10^6, so a power stays below 20

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                         // the largest value allowed
        int length = sc.nextInt();                    // how many elements each array has

        // climbs[power] = ways one prime's power can climb from 0 and end at exactly 'power',
        //                 never going down, over the 'length' places of the array
        long[] climbs = new long[MAX_POWER + 1];
        Arrays.fill(climbs, 1);                       // length 1: the only place must hold that power
        for (int step = 1; step < length; step++) {   // add one more place at the end, holding 'power':
            for (int power = 1; power <= MAX_POWER; power++) {
                // new climbs[power] = old climbs[0] + ... + old climbs[power] (climbs[power - 1] is already new)
                climbs[power] = (climbs[power] + climbs[power - 1]) % MOD;
            }
        }

        long total = 0;
        for (int last = 1; last <= n; last++) {       // last = the last element of the array
            long count = 1;                           // how many arrays end with 'last'
            int rest = last;
            for (int prime = 2; (long) prime * prime <= rest; prime++) {   // split 'last' into prime powers
                int power = 0;
                while (rest % prime == 0) { rest /= prime; power++; }
                count = count * climbs[power] % MOD;  // each prime climbs on its own, so multiply
            }
            if (rest > 1) count = count * climbs[1] % MOD;   // one prime is left over, with power 1
            total = (total + count) % MOD;
        }
        System.out.println(total);
    }
}
