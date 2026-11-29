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

        // a[0 .. lo-1] are 0s, a[lo .. mid-1] are 1s, a[mid .. hi] are not looked at yet, a[hi+1 .. n-1] are 2s
        int lo = 0, mid = 0, hi = n - 1;
        while (mid <= hi) {
            if (a[mid] == 0) {
                int tmp = a[lo]; a[lo] = a[mid]; a[mid] = tmp;   // send the 0 to the end of the 0 zone
                lo++;
                mid++;
            } else if (a[mid] == 1) {
                mid++;                                           // a 1 is already in the right zone
            } else {
                int tmp = a[mid]; a[mid] = a[hi]; a[hi] = tmp;   // send the 2 to the front of the 2 zone
                hi--;                                            // mid stays: the number that came from hi is not checked yet
            }
        }

        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(a[i]);
        }
        System.out.println(out);
    }
}
