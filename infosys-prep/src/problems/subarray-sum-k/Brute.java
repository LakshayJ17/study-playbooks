// Brute force: try every start i, move the end j right with a running total
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long count = 0;
        for (int i = 0; i < n; i++) {          // the stretch starts on day i
            long total = 0;                    // total of days i..j (can reach 10^14, so long)
            for (int j = i; j < n; j++) {      // the stretch ends on day j
                total += a[j];
                if (total == k) count++;
            }
        }

        System.out.println(count);
    }
}
