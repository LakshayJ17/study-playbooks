import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) { a[i] = sc.nextLong(); }

        long evenSum = 0;   // positions 0, 2, 4, ...
        long oddSum = 0;    // positions 1, 3, 5, ...  (long: the sums can pass 2 * 10^9)
        for (int i = 0; i < n; i++) {
            if (i % 2 == 0) evenSum += a[i];
            else oddSum += a[i];
        }
        System.out.println(evenSum - oddSum);
    }
}
