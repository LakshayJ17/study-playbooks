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
        Arrays.sort(a);                          // sort first: the pointers need it, and repeats sit side by side

        List<int[]> found = new ArrayList<>();
        for (int i = 0; i < n - 2; i++) {
            if (i > 0 && a[i] == a[i - 1]) continue;   // same first number as the last i: it would find the same triplets
            int lo = i + 1, hi = n - 1;
            while (lo < hi) {
                int total = a[i] + a[lo] + a[hi];
                if (total < 0) {
                    lo++;                        // too small: only a bigger middle number can help
                } else if (total > 0) {
                    hi--;                        // too big: only a smaller last number can help
                } else {
                    found.add(new int[]{a[i], a[lo], a[hi]});
                    lo++;
                    hi--;
                    while (lo < hi && a[lo] == a[lo - 1]) lo++;   // skip copies of the middle number we just used
                }
            }
        }

        StringBuilder out = new StringBuilder();
        out.append(found.size()).append('\n');
        for (int[] t : found) out.append(t[0]).append(' ').append(t[1]).append(' ').append(t[2]).append('\n');
        System.out.print(out);
    }
}
