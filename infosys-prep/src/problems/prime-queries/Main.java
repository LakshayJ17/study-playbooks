import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken(); int q = (int) in.nval;
        int[][] queries = new int[q][2];       // queries[i] = {l, r}
        int n = 1;                              // we only need primes up to n
        for (int i = 0; i < q; i++) {
            in.nextToken(); queries[i][0] = (int) in.nval;
            in.nextToken(); queries[i][1] = (int) in.nval;
            n = Math.max(n, queries[i][1]);     // n = the biggest r
        }

        // isPrime[x] is true if x is prime. Start with "all prime" from 2 up.
        boolean[] isPrime = new boolean[n + 1];
        Arrays.fill(isPrime, 2, n + 1, true);
        for (int i = 2; i * i <= n; i++) {
            if (!isPrime[i]) continue;
            for (int j = i * i; j <= n; j += i) {
                isPrime[j] = false;             // a multiple of i is not prime
            }
        }

        // count[x] = how many primes there are from 1 to x
        int[] count = new int[n + 1];
        for (int x = 1; x <= n; x++) {
            count[x] = count[x - 1] + (isPrime[x] ? 1 : 0);
        }

        StringBuilder out = new StringBuilder();
        for (int[] query : queries) {
            int l = query[0], r = query[1];
            // primes up to R, minus the primes before L
            out.append(count[r] - count[l - 1]).append('\n');
        }
        System.out.print(out);
    }
}
