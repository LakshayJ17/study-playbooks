import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];                 // already sorted, smallest first
        for (int i = 0; i < n; i++) { a[i] = sc.nextLong(); }
        long target = sc.nextLong();

        int L = 0, R = n - 1;
        while (L < R) {
            long s = a[L] + a[R];
            if (s == target) {
                System.out.println(L + " " + R);
                return;
            }
            if (s > target) R--;   // too big: a[R] cannot pair with anyone, drop it
            else L++;              // too small: a[L] cannot pair with anyone, drop it
        }
        System.out.println(-1);
    }
}
