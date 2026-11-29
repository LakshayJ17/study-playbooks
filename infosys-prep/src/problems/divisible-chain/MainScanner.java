import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    static final int MOD = 10000;   // the modulus reported for this problem; check your statement

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int k = sc.nextInt();

        // ways[v] = number of valid arrays of the current length that END with value v
        long[] ways = new long[n + 1];
        for (int v = 1; v <= n; v++) ways[v] = 1;     // length 1: every single value is one array

        for (int step = 1; step < k; step++) {        // grow the arrays one element at a time (k - 1 times)
            long[] newWays = new long[n + 1];
            for (int v = 1; v <= n; v++) {
                if (ways[v] == 0) continue;
                // the next element must be a multiple of v: v, 2v, 3v, ...
                for (int m = v; m <= n; m += v) newWays[m] = (newWays[m] + ways[v]) % MOD;
            }
            ways = newWays;
        }

        long total = 0;                               // every array ends with some value v
        for (int v = 1; v <= n; v++) total = (total + ways[v]) % MOD;
        System.out.println(total);
    }
}
