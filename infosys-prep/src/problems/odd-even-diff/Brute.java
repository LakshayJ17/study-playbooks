// Brute force: copy the even-position and odd-position numbers into two lists, then add each list.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        List<Long> evens = new ArrayList<>();   // copies of the numbers at positions 0, 2, 4, ...
        List<Long> odds = new ArrayList<>();    // copies of the numbers at positions 1, 3, 5, ...
        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) evens.add(a[i]);
            else odds.add(a[i]);
        }

        long evenSum = 0;                       // long: the sums can pass 2 * 10^9
        for (long x : evens) evenSum += x;
        long oddSum = 0;
        for (long x : odds) oddSum += x;
        System.out.println(evenSum - oddSum);
    }
}
