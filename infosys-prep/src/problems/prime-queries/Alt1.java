import java.util.*;

public class Main {
    // Another way: sieve once, keep the primes in a sorted list, and count the ones from low to high with binary search.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int queryCount = sc.nextInt();                 // how many queries
        int[][] queries = new int[queryCount][2];      // queries[i] = {low, high}
        int limit = 1;                                 // we only need primes up to limit = the biggest high
        for (int i = 0; i < queryCount; i++) {
            queries[i][0] = sc.nextInt();
            queries[i][1] = sc.nextInt();
            limit = Math.max(limit, queries[i][1]);
        }

        boolean[] isPrime = new boolean[limit + 1];
        Arrays.fill(isPrime, 2, limit + 1, true);
        for (int i = 2; i * i <= limit; i++) {
            if (!isPrime[i]) continue;
            for (int multiple = i * i; multiple <= limit; multiple += i) isPrime[multiple] = false;   // cross out i*i, i*i + i, ...
        }

        int[] primes = new int[limit + 1];             // 2, 3, 5, 7, ... in increasing order
        int size = 0;                                  // how many primes are stored
        for (int number = 2; number <= limit; number++) {
            if (isPrime[number]) primes[size++] = number;
        }

        StringBuilder answers = new StringBuilder();
        for (int[] query : queries) {
            int low = query[0], high = query[1];
            // (how many primes are at most high) - (how many primes are smaller than low)
            answers.append(countBelow(primes, size, high + 1) - countBelow(primes, size, low)).append('\n');
        }
        System.out.print(answers);
    }

    // binary search: how many of primes[0 .. size-1] are smaller than value
    static int countBelow(int[] primes, int size, int value) {
        int left = 0, right = size;
        while (left < right) {
            int mid = (left + right) / 2;
            if (primes[mid] < value) left = mid + 1;
            else right = mid;
        }
        return left;
    }
}
