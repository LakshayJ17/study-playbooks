// Brute force: try every way to put each number into group A or group B
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int total = 0;
        for (int x : a) total += x;
        // mask runs over all 2^n splits: bit i of mask = 1 means a[i] goes to group A
        for (long mask = 0; mask < (1L << n); mask++) {
            int groupA = 0;
            for (int i = 0; i < n; i++) {
                if (((mask >> i) & 1) == 1) groupA += a[i];
            }
            if (2 * groupA == total) {        // group B holds the rest, total - groupA, so both are equal
                System.out.println("Yes");
                return;
            }
        }
        System.out.println("No");             // no split worked
    }
}
