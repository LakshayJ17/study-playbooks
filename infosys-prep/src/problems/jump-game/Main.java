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

        int jumps = 0;         // jumps taken so far
        int end = 0;           // the farthest place we can reach with `jumps` jumps
        int far = 0;           // the farthest place we can reach with one jump more
        for (int i = 0; i < n - 1; i++) {       // we never need to jump from the last place
            far = Math.max(far, i + a[i]);      // from place i we can land anywhere up to i + a[i]
            if (i == end) {                     // we have looked at every place reachable with `jumps` jumps
                if (far <= i) {                 // and none of them gets us past i: we are stuck
                    System.out.println(-1);
                    return;
                }
                jumps++;                        // one more jump ...
                end = far;                      // ... reaches every place up to far
                if (end >= n - 1) break;        // the last place is now within reach
            }
        }

        System.out.println(jumps);
    }
}
