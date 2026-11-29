import java.util.*;

public class Main {
    // Another way: no % test. Jump straight to the even positions (step 2 from 0), then to the odd ones (step 2 from 1).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long evenSum = 0;                   // long: the sums can pass 2 * 10^9
        for (int i = 0; i < n; i += 2) {     // i = 0, 2, 4, ...
            evenSum += a[i];
        }

        long oddSum = 0;
        for (int i = 1; i < n; i += 2) {     // i = 1, 3, 5, ...
            oddSum += a[i];
        }

        System.out.println(evenSum - oddSum);
    }
}
