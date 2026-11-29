import java.util.*;

public class Main {
    // Another way: copy every non-zero down to place w (no swaps), then fill places w .. n-1 with zeros.
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int w = 0;                             // the next place that should receive a non-zero number
        for (int i = 0; i < n; i++) {          // pass 1: copy every non-zero down, keeping its order
            if (a[i] != 0) {
                a[w] = a[i];
                w++;
            }
        }

        for (int i = w; i < n; i++) {          // pass 2: whatever is left after place w-1 must be zeros
            a[i] = 0;
        }

        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
