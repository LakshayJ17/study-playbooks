// Brute force: try every block a[i..j], adding one number at a time as j moves right.
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long best = a[0];                    // the block must hold at least one number
        for (int i = 0; i < n; i++) {        // every start
            long total = 0;
            for (int j = i; j < n; j++) {    // every end, moving right
                total += a[j];               // total of the block a[i..j]
                best = Math.max(best, total);
            }
        }
        System.out.println(best);
    }
}
