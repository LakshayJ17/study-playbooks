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

        int w = 0;                             // the next place that should receive a non-zero number
        for (int i = 0; i < n; i++) {
            if (a[i] != 0) {
                int t = a[w];                  // swap a[w] and a[i]: the non-zero moves down to place w,
                a[w] = a[i];                   // the zero at w moves up to i
                a[i] = t;
                w++;                           // places 0 .. w-1 now hold the non-zeros, in their old order
            }
        }

        StringBuilder out = new StringBuilder();   // build the whole line, then print once (fast)
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
