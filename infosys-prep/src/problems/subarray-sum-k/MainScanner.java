import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        // prefix total -> how many times we have seen it so far.
        // The 0 stands for "before day 1": it lets a block start at the very first day.
        HashMap<Long, Integer> seen = new HashMap<>();
        seen.put(0L, 1);
        long prefix = 0;   // total of all days up to and including today (can reach 10^14)
        long count = 0;    // can reach about 5 * 10^9, too big for int
        for (int i = 0; i < n; i++) {
            long x = a[i];
            prefix += x;
            // a block that ends today has total k exactly when an earlier prefix was prefix - k
            count += seen.getOrDefault(prefix - k, 0);
            seen.put(prefix, seen.getOrDefault(prefix, 0) + 1);   // store today's prefix for later days
        }
        System.out.println(count);
    }
}
