// Brute force: check every pair i < j and count the ones with a[i] > a[j].
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long inv = 0;                         // long: the count can pass 2 * 10^9
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) { // every later place j
                if (a[i] > a[j]) inv++;       // a bigger number stands before a smaller one
            }
        }
        System.out.println(inv);
    }
}
