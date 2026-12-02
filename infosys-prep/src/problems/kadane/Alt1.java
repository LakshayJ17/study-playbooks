import java.util.*;

public class Main {
    // Another way: prefix sums. A block's total is (prefix now) - (prefix before it starts); subtract the smallest earlier prefix.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();                   // how many numbers
        long[] numbers = new long[n];
        for (int i = 0; i < n; i++) numbers[i] = sc.nextLong();

        long prefix = 0;   // total of all numbers up to and including the current one
        long lowest = 0;   // smallest prefix total seen BEFORE the current number (0 = nothing taken yet)
        long best = numbers[0];
        for (long number : numbers) {
            prefix += number;
            // block ending here = prefix minus some earlier prefix; subtract the smallest one
            best = Math.max(best, prefix - lowest);
            lowest = Math.min(lowest, prefix);   // only now may this prefix be used, so the block is never empty
        }
        System.out.println(best);
    }
}
