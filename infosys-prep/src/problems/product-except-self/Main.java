import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st = new StringTokenizer("");

    static String next() throws IOException {   // the next word of the input, whatever line it is on
        while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    public static void main(String[] args) throws IOException {
        int n = Integer.parseInt(next());
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = Integer.parseInt(next());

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
