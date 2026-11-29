import java.util.*;

public class Main {
    // Another way: counting. Count the 0s, 1s and 2s, then write them back in order.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        // pass 1: count the 0s, 1s and 2s
        int[] count = new int[3];
        for (int x : a) count[x]++;

        // pass 2: write count[0] zeros, then count[1] ones, then count[2] twos
        int i = 0;
        for (int value = 0; value < 3; value++) {
            for (int k = 0; k < count[value]; k++) {
                a[i] = value;
                i++;
            }
        }

        StringBuilder out = new StringBuilder();
        for (int j = 0; j < n; j++) {
            if (j > 0) out.append(' ');
            out.append(a[j]);
        }
        System.out.println(out);
    }
}
