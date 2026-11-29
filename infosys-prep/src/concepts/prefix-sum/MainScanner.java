import java.util.*;

public class Main {
    // Same solution as the BufferedReader version, reading input with Scanner (simpler to read, a little slower on very large inputs).
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) {
            a[i] = sc.nextLong();
        }

        // prefix[k] = sum of the first k numbers; prefix[0] = 0
        long[] prefix = new long[n + 1];
        for (int i = 0; i < n; i++) {
            prefix[i + 1] = prefix[i] + a[i];
        }

        int q = sc.nextInt();
        StringBuilder out = new StringBuilder();
        for (int query = 0; query < q; query++) {
            int l = sc.nextInt();
            int r = sc.nextInt();
            out.append(prefix[r + 1] - prefix[l]).append('\n');   // sum of a[l..r]
        }
        System.out.print(out);
    }
}
