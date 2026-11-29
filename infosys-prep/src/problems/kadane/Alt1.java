import java.util.*;

public class Main {
    // Another way: prefix sums. A block's total is prefix[j] - prefix[i]; subtract the smallest earlier prefix.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long prefix = 0;   // total of a[0..i], the numbers up to and including the current one
        long low = 0;      // smallest prefix total seen BEFORE the current number (0 = nothing taken yet)
        long best = a[0];
        for (int i = 0; i < n; i++) {
            long x = a[i];
            prefix += x;
            // block ending here = prefix minus some earlier prefix; subtract the smallest one
            best = Math.max(best, prefix - low);
            low = Math.min(low, prefix);   // only now may this prefix be used, so the block is never empty
        }
        System.out.println(best);
    }
}
