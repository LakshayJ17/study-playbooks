import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        long[] left = new long[n];           // left[i] = product of everything BEFORE place i (1 if nothing is before)
        left[0] = 1;
        for (int i = 1; i < n; i++) left[i] = left[i - 1] * a[i - 1];

        long[] right = new long[n];          // right[i] = product of everything AFTER place i (1 if nothing is after)
        right[n - 1] = 1;
        for (int i = n - 2; i >= 0; i--) right[i] = right[i + 1] * a[i + 1];

        long[] ans = new long[n];            // long: a product can pass 2 * 10^9 quickly
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            ans[i] = left[i] * right[i];     // (everything before i) times (everything after i)
            if (i > 0) out.append(' ');
            out.append(ans[i]);
        }
        System.out.println(out);
    }
}
