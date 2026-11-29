import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long cur = a[0];    // best total of a block that ends at the current number
        long best = a[0];   // best total seen anywhere so far
        for (int i = 1; i < n; i++) {     // a[0] is already used, so start at the second number
            long x = a[i];
            // either extend the previous block or start a new block at x
            cur = Math.max(x, cur + x);
            best = Math.max(best, cur);
        }
        System.out.println(best);
    }
}
