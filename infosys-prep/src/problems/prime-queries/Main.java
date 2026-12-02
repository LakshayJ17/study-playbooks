import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int queryCount = (int) in.nval;                // how many queries
        int[][] queries = new int[queryCount][2];      // queries[i] = {low, high}
        int limit = 1;                                 // we only need primes up to limit = the biggest high
        for (int i = 0; i < queryCount; i++) {
            in.nextToken(); queries[i][0] = (int) in.nval;
            in.nextToken(); queries[i][1] = (int) in.nval;
            limit = Math.max(limit, queries[i][1]);
        }

        // isPrime[number] is true if number is prime. Start with "maybe prime" from 2 up (0 and 1 stay false).
        boolean[] isPrime = new boolean[limit + 1];
        Arrays.fill(isPrime, 2, limit + 1, true);
        for (int i = 2; i * i <= limit; i++) {
            if (!isPrime[i]) continue;                 // i was crossed out, so it is not prime
            for (int multiple = i * i; multiple <= limit; multiple += i) {
                isPrime[multiple] = false;             // a multiple of i is not prime
            }
        }

        // count[number] = how many primes there are from 1 to number
        int[] count = new int[limit + 1];
        for (int number = 1; number <= limit; number++) {
            count[number] = count[number - 1] + (isPrime[number] ? 1 : 0);
        }

        StringBuilder answers = new StringBuilder();
        for (int[] query : queries) {
            int low = query[0], high = query[1];
            // (primes from 1 to high) minus (primes from 1 to low - 1) = primes from low to high
            answers.append(count[high] - count[low - 1]).append('\n');
        }
        System.out.print(answers);
    }
}
