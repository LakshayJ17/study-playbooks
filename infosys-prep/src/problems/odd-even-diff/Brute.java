// Brute force: copy the even-position and odd-position numbers into two lists, then add up each list.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) {
            numbers[i] = sc.nextLong();
        }

        List<Long> evens = new ArrayList<>();   // copies of the numbers at positions 0, 2, 4, ...
        List<Long> odds = new ArrayList<>();    // copies of the numbers at positions 1, 3, 5, ...
        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) evens.add(numbers[i]);
            else odds.add(numbers[i]);
        }

        long evenSum = 0;                       // long: the totals can pass 2 * 10^9
        for (long number : evens) evenSum += number;
        long oddSum = 0;
        for (long number : odds) oddSum += number;
        System.out.println(evenSum - oddSum);
    }
}
