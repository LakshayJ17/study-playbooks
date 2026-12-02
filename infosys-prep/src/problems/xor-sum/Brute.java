// Brute force: try every x from 0 to limit and add up x ^ number for every number
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                  // how many numbers
        long limit = sc.nextLong();            // x may be anything from 0 to limit
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        long best = 0;
        for (long x = 0; x <= limit; x++) {               // every allowed x
            long total = 0;                               // can reach about 10^14, so long
            for (long number : numbers) total += x ^ number;   // XorSum(x), one number at a time
            best = Math.max(best, total);
        }

        System.out.println(best);
    }
}
