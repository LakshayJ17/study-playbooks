import java.util.*;

public class Main {
    // Another way: sieve once, keep the primes in a sorted list, and count the ones from l to r with binary search.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int q = sc.nextInt();
        int[][] queries = new int[q][2];       // queries[i] = {l, r}
        int n = 1;                              // we only need primes up to n
        for (int i = 0; i < q; i++) {
            queries[i][0] = sc.nextInt();
            queries[i][1] = sc.nextInt();
            n = Math.max(n, queries[i][1]);     // n = the biggest R
        }

        boolean[] isPrime = new boolean[n + 1];
        Arrays.fill(isPrime, 2, n + 1, true);
        for (int i = 2; i * i <= n; i++) {
            if (!isPrime[i]) continue;
            for (int j = i * i; j <= n; j += i) isPrime[j] = false;   // cross out i*i, i*i + i, ...
        }

        int[] primes = new int[n + 1];          // 2, 3, 5, 7, ... in increasing order
        int size = 0;                           // how many primes are stored
        for (int x = 2; x <= n; x++) if (isPrime[x]) primes[size++] = x;

        StringBuilder out = new StringBuilder();
        for (int[] query : queries) {
            int l = query[0], r = query[1];
            // (how many primes are at most r) - (how many primes are smaller than l)
            out.append(countBelow(primes, size, r + 1) - countBelow(primes, size, l)).append('\n');
        }
        System.out.print(out);
    }

    // binary search: how many of primes[0 .. size-1] are smaller than x
    static int countBelow(int[] primes, int size, int x) {
        int lo = 0, hi = size;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (primes[mid] < x) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
